from __future__ import annotations

from datetime import datetime, timezone
import logging
import time

from app.backend_client import BackendClient
from app.config import settings
from app.snmp_client import SnmpClient


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
)


class PollingService:
    def __init__(self) -> None:
        self.backend_client = BackendClient()
        self.snmp_client = SnmpClient()
        self.previous_counters: dict[int, dict[str, float]] = {}
        self.poll_interval_seconds = settings.poll_interval_seconds

    def run_forever(self) -> None:
        logging.info("SNMP poller started with %s second interval", self.poll_interval_seconds)

        while True:
            started_at = time.time()
            self.run_once()
            elapsed = time.time() - started_at
            sleep_seconds = max(self.poll_interval_seconds - elapsed, 1)
            time.sleep(sleep_seconds)

    def run_once(self) -> None:
        self._refresh_system_config()

        try:
            devices = self.backend_client.get_devices()
        except Exception as exc:  # pragma: no cover - operational logging
            logging.error("Failed to fetch devices from backend: %s", exc)
            return

        for device in devices:
            self._poll_single_device(device)

    def _refresh_system_config(self) -> None:
        try:
            config = self.backend_client.get_system_config()
            next_interval = int(config.get("pollingIntervalSeconds", self.poll_interval_seconds))
            if next_interval > 0 and next_interval != self.poll_interval_seconds:
                logging.info("SNMP poll interval changed from %s to %s seconds", self.poll_interval_seconds, next_interval)
                self.poll_interval_seconds = next_interval
        except Exception as exc:  # pragma: no cover - operational logging
            logging.warning("Failed to fetch system config; using %s second interval: %s", self.poll_interval_seconds, exc)

    def _poll_single_device(self, device: dict) -> None:
        device_id = int(device["id"])
        now = datetime.now(timezone.utc)
        recorded_at = now.isoformat().replace("+00:00", "Z")

        try:
            result = self.snmp_client.poll_device(device)
            inbound_bps, outbound_bps = self._calculate_rates(
                device_id=device_id,
                inbound_octets=result.inbound_octets,
                outbound_octets=result.outbound_octets,
                current_time=now.timestamp(),
            )

            payload = {
                "deviceId": device_id,
                "recordedAt": recorded_at,
                "status": "online",
                "systemName": result.system_name,
                "uptimeSeconds": result.uptime_seconds,
                "cpuUsagePercent": result.cpu_usage_percent,
                "memoryUsagePercent": result.memory_usage_percent,
                "trafficInBps": inbound_bps,
                "trafficOutBps": outbound_bps,
                "errorMessage": None,
            }

            self.backend_client.submit_metric(payload)
            logging.info(
                "Polled device %s (%s:%s) successfully",
                device["name"],
                device["ipAddress"],
                device["port"],
            )
        except Exception as exc:  # pragma: no cover - operational logging
            payload = {
                "deviceId": device_id,
                "recordedAt": recorded_at,
                "status": "offline",
                "systemName": None,
                "uptimeSeconds": None,
                "cpuUsagePercent": None,
                "memoryUsagePercent": None,
                "trafficInBps": None,
                "trafficOutBps": None,
                "errorMessage": str(exc),
            }
            try:
                self.backend_client.submit_metric(payload)
            except Exception as submit_exc:
                logging.error("Failed to report offline metric for device %s: %s", device_id, submit_exc)
            logging.warning("Device %s is offline or unreachable: %s", device["name"], exc)

    def _calculate_rates(
        self,
        device_id: int,
        inbound_octets: int,
        outbound_octets: int,
        current_time: float,
    ) -> tuple[float, float]:
        previous = self.previous_counters.get(device_id)
        self.previous_counters[device_id] = {
            "time": current_time,
            "inbound_octets": float(inbound_octets),
            "outbound_octets": float(outbound_octets),
        }

        if not previous:
            return 0.0, 0.0

        interval = max(current_time - previous["time"], 1)
        inbound_delta = max(inbound_octets - previous["inbound_octets"], 0)
        outbound_delta = max(outbound_octets - previous["outbound_octets"], 0)

        inbound_bps = (inbound_delta * 8) / interval
        outbound_bps = (outbound_delta * 8) / interval
        return round(inbound_bps, 2), round(outbound_bps, 2)

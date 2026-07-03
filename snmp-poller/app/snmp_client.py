from __future__ import annotations

from dataclasses import dataclass
from typing import Any
from pysnmp.hlapi import (
    CommunityData,
    ContextData,
    ObjectIdentity,
    ObjectType,
    SnmpEngine,
    UdpTransportTarget,
    getCmd,
    nextCmd,
)

from app.config import settings

SYS_UPTIME_OID = "1.3.6.1.2.1.1.3.0"
SYS_NAME_OID = "1.3.6.1.2.1.1.5.0"
IF_DESCR_OID = "1.3.6.1.2.1.2.2.1.2"
IF_HC_IN_OCTETS_OID = "1.3.6.1.2.1.31.1.1.1.6"
IF_HC_OUT_OCTETS_OID = "1.3.6.1.2.1.31.1.1.1.10"
IF_IN_OCTETS_OID = "1.3.6.1.2.1.2.2.1.10"
IF_OUT_OCTETS_OID = "1.3.6.1.2.1.2.2.1.16"
HR_PROCESSOR_LOAD_OID = "1.3.6.1.2.1.25.3.3.1.2"
HR_STORAGE_TYPE_OID = "1.3.6.1.2.1.25.2.3.1.2"
HR_STORAGE_ALLOCATION_UNITS_OID = "1.3.6.1.2.1.25.2.3.1.4"
HR_STORAGE_SIZE_OID = "1.3.6.1.2.1.25.2.3.1.5"
HR_STORAGE_USED_OID = "1.3.6.1.2.1.25.2.3.1.6"
HR_STORAGE_RAM_TYPE = "1.3.6.1.2.1.25.2.1.2"

PROFILE_PREFERENCES = {
    "docker_snmp": ["eth0"],
    "mikrotik": ["ether1", "bridge", "sfp-sfpplus1"],
    "generic_router": [],
}

DEVICE_TYPE_PREFERENCES = {
    "server": ["eth0", "ens160", "ens192", "enp0s3", "Wi-Fi"],
    "router": ["wan", "ether1", "ge0", "gigabitethernet0/0", "eth0"],
    "switch": ["uplink", "ge0", "gi0/1", "gigabitethernet0/1", "eth0"],
    "firewall": ["wan1", "port1", "ether1", "external", "eth0"],
    "wireless": ["wlan0", "wifi", "wireless", "ath0"],
    "virtual": ["eth0", "ens160"],
    "other": [],
}

VENDOR_PREFERENCES = {
    "mikrotik": ["ether1", "bridge"],
    "cisco": ["gigabitethernet0/0", "gi0/0", "gigabitethernet0/1", "gi0/1"],
    "fortinet": ["wan1", "port1", "wan2", "port2"],
    "ubiquiti": ["eth0", "eth1", "wan", "lan0"],
    "tp-link": ["wan", "lan1", "lan"],
    "huawei": ["gigabitethernet0/0/0", "gigabitethernet0/0/1"],
    "net-snmp": ["eth0"],
    "generic": [],
}


@dataclass
class PollResult:
    system_name: str
    uptime_seconds: int
    cpu_usage_percent: float | None
    memory_usage_percent: float | None
    interface_name: str | None
    inbound_octets: int
    outbound_octets: int


class SnmpClient:
    def __init__(self) -> None:
        self.timeout = settings.snmp_timeout_seconds
        self.retries = settings.snmp_retries

    def poll_device(self, device: dict[str, Any]) -> PollResult:
        interfaces = self._resolve_interfaces(device)
        system_name = self._get_string_value(device, SYS_NAME_OID)
        uptime_ticks = self._get_int_value(device, SYS_UPTIME_OID)
        uptime_seconds = int(uptime_ticks / 100)
        cpu_usage_percent = self._get_cpu_usage_percent(device)
        memory_usage_percent = self._get_memory_usage_percent(device)
        inbound_octets = 0
        outbound_octets = 0

        for interface_index, _interface_name in interfaces:
            inbound_octets += self._get_counter_value(device, IF_HC_IN_OCTETS_OID, IF_IN_OCTETS_OID, interface_index)
            outbound_octets += self._get_counter_value(device, IF_HC_OUT_OCTETS_OID, IF_OUT_OCTETS_OID, interface_index)

        if len(interfaces) == 1:
            interface_name = interfaces[0][1]
        else:
            interface_name = "aggregate"

        return PollResult(
            system_name=system_name,
            uptime_seconds=uptime_seconds,
            cpu_usage_percent=cpu_usage_percent,
            memory_usage_percent=memory_usage_percent,
            interface_name=interface_name,
            inbound_octets=inbound_octets,
            outbound_octets=outbound_octets,
        )

    def _community(self, device: dict[str, Any]) -> CommunityData:
        snmp_version = str(device.get("snmpVersion", "2c"))
        mp_model = 0 if snmp_version == "1" else 1
        return CommunityData(str(device["community"]), mpModel=mp_model)

    def _transport(self, device: dict[str, Any]) -> UdpTransportTarget:
        host = str(device["ipAddress"])
        if host in {"127.0.0.1", "localhost"}:
            host = settings.loopback_host_alias

        return UdpTransportTarget(
            (host, int(device["port"])),
            timeout=self.timeout,
            retries=self.retries,
        )

    def _get_string_value(self, device: dict[str, Any], oid: str) -> str:
        value = self._get_value(device, oid)
        return value.prettyPrint()

    def _get_int_value(self, device: dict[str, Any], oid: str) -> int:
        value = self._get_value(device, oid)
        return int(value)

    def _get_counter_value(
        self,
        device: dict[str, Any],
        primary_base_oid: str,
        fallback_base_oid: str,
        interface_index: int,
    ) -> int:
        try:
            return self._get_int_value(device, f"{primary_base_oid}.{interface_index}")
        except RuntimeError:
            return self._get_int_value(device, f"{fallback_base_oid}.{interface_index}")

    def _get_value(self, device: dict[str, Any], oid: str) -> Any:
        iterator = getCmd(
            SnmpEngine(),
            self._community(device),
            self._transport(device),
            ContextData(),
            ObjectType(ObjectIdentity(oid)),
        )
        error_indication, error_status, _error_index, var_binds = next(iterator)

        if error_indication:
            raise RuntimeError(str(error_indication))
        if error_status:
            raise RuntimeError(error_status.prettyPrint())

        return var_binds[0][1]

    def _resolve_interfaces(self, device: dict[str, Any]) -> list[tuple[int, str]]:
        profile = str(device.get("profile", "generic_router"))
        device_type = str(device.get("deviceType", "other")).lower()
        vendor = str(device.get("vendor", "")).strip().lower()
        preferred_interface = str(device.get("preferredInterface", "")).strip()
        interfaces: list[tuple[int, str]] = []

        for error_indication, error_status, _error_index, var_binds in nextCmd(
            SnmpEngine(),
            self._community(device),
            self._transport(device),
            ContextData(),
            ObjectType(ObjectIdentity(IF_DESCR_OID)),
            lexicographicMode=False,
        ):
            if error_indication:
                raise RuntimeError(str(error_indication))
            if error_status:
                raise RuntimeError(error_status.prettyPrint())

            oid, value = var_binds[0]
            interface_index = int(oid.prettyPrint().split(".")[-1])
            interface_name = value.prettyPrint()

            if interface_name.lower() == "lo":
                continue

            interfaces.append((interface_index, interface_name))

        if not interfaces:
            raise RuntimeError("No usable SNMP interfaces found")

        explicit_matches = self._match_interface_preferences(
            interfaces,
            [item.strip() for item in preferred_interface.split(",") if item.strip()],
        )
        if explicit_matches:
            return explicit_matches

        preferred_names = (
            PROFILE_PREFERENCES.get(profile, [])
            + DEVICE_TYPE_PREFERENCES.get(device_type, [])
            + VENDOR_PREFERENCES.get(vendor, [])
        )

        selected_interfaces = self._match_interface_preferences(interfaces, preferred_names)

        if selected_interfaces:
            return selected_interfaces

        return interfaces

    def _get_cpu_usage_percent(self, device: dict[str, Any]) -> float | None:
        samples: list[int] = []

        try:
            for error_indication, error_status, _error_index, var_binds in nextCmd(
                SnmpEngine(),
                self._community(device),
                self._transport(device),
                ContextData(),
                ObjectType(ObjectIdentity(HR_PROCESSOR_LOAD_OID)),
                lexicographicMode=False,
            ):
                if error_indication:
                    raise RuntimeError(str(error_indication))
                if error_status:
                    raise RuntimeError(error_status.prettyPrint())

                samples.append(int(var_binds[0][1]))
        except Exception:
            return None

        if not samples:
            return None

        return round(sum(samples) / len(samples), 2)

    def _get_memory_usage_percent(self, device: dict[str, Any]) -> float | None:
        total_bytes = 0
        used_bytes = 0

        try:
            for error_indication, error_status, _error_index, var_binds in nextCmd(
                SnmpEngine(),
                self._community(device),
                self._transport(device),
                ContextData(),
                ObjectType(ObjectIdentity(HR_STORAGE_TYPE_OID)),
                lexicographicMode=False,
            ):
                if error_indication:
                    raise RuntimeError(str(error_indication))
                if error_status:
                    raise RuntimeError(error_status.prettyPrint())

                oid, value = var_binds[0]
                if value.prettyPrint() != HR_STORAGE_RAM_TYPE:
                    continue

                storage_index = int(oid.prettyPrint().split(".")[-1])
                allocation_units = self._get_int_value(device, f"{HR_STORAGE_ALLOCATION_UNITS_OID}.{storage_index}")
                storage_size = self._get_int_value(device, f"{HR_STORAGE_SIZE_OID}.{storage_index}")
                storage_used = self._get_int_value(device, f"{HR_STORAGE_USED_OID}.{storage_index}")

                total_bytes += allocation_units * storage_size
                used_bytes += allocation_units * storage_used
        except Exception:
            return None

        if total_bytes <= 0:
            return None

        return round((used_bytes / total_bytes) * 100, 2)

    def _match_interface_preferences(
        self,
        interfaces: list[tuple[int, str]],
        preferred_names: list[str],
    ) -> list[tuple[int, str]]:
        if not preferred_names:
            return []

        exact_matches: list[tuple[int, str]] = []

        for preferred_name in preferred_names:
            for interface_index, interface_name in interfaces:
                if interface_name.lower() == preferred_name.lower():
                    exact_matches.append((interface_index, interface_name))

        if exact_matches:
            return exact_matches

        contains_matches: list[tuple[int, str]] = []

        for preferred_name in preferred_names:
            for interface_index, interface_name in interfaces:
                if preferred_name.lower() in interface_name.lower():
                    contains_matches.append((interface_index, interface_name))

        return contains_matches

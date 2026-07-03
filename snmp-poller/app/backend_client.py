from __future__ import annotations

from typing import Any
import requests

from app.config import settings


class BackendClient:
    def __init__(self) -> None:
        self.base_url = settings.backend_api_url.rstrip("/")
        self.timeout = settings.http_timeout_seconds
        self.headers = {"X-Internal-Api-Token": settings.internal_api_token}

    def get_devices(self) -> list[dict[str, Any]]:
        response = requests.get(
            f"{self.base_url}/api/devices",
            params={"active": "true"},
            headers=self.headers,
            timeout=self.timeout,
        )
        response.raise_for_status()
        return response.json()

    def get_system_config(self) -> dict[str, Any]:
        response = requests.get(
            f"{self.base_url}/api/internal/system-config",
            headers=self.headers,
            timeout=self.timeout,
        )
        response.raise_for_status()
        return response.json()

    def submit_metric(self, payload: dict[str, Any]) -> None:
        response = requests.post(
            f"{self.base_url}/api/internal/metrics",
            json=payload,
            headers=self.headers,
            timeout=self.timeout,
        )
        response.raise_for_status()

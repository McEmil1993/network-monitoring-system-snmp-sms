from dataclasses import dataclass
import os


@dataclass(frozen=True)
class Settings:
    backend_api_url: str = os.getenv("BACKEND_API_URL", "http://backend:8080")
    internal_api_token: str = os.getenv("INTERNAL_API_TOKEN", "dev-only-change-this-internal-token")
    poll_interval_seconds: int = int(os.getenv("POLL_INTERVAL_SECONDS", "5"))
    http_timeout_seconds: int = int(os.getenv("HTTP_TIMEOUT_SECONDS", "10"))
    snmp_timeout_seconds: int = int(os.getenv("SNMP_TIMEOUT_SECONDS", "2"))
    snmp_retries: int = int(os.getenv("SNMP_RETRIES", "1"))
    loopback_host_alias: str = os.getenv("LOOPBACK_HOST_ALIAS", "host.docker.internal")


settings = Settings()

#!/bin/sh
set -eu

THRESHOLD="${1:-100}"
COOLDOWN="${2:-5}"
ITERATIONS="${3:-1500}"
SLEEP_SECONDS="${4:-0.005}"

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"

sh "${SCRIPT_DIR}/set-high-traffic-threshold.sh" "${THRESHOLD}" "${COOLDOWN}"

echo "Generating SNMP burst to trigger high traffic alert"
docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-burst.sh snmp_device_1 public "${ITERATIONS}" "${SLEEP_SECONDS}"

echo "Waiting 12 seconds for poller + worker + socket pipeline"
sleep 12

echo "Recent alerts:"
curl -s http://localhost:8091/api/alerts?limit=5
echo
echo "Recent SMS logs:"
curl -s http://localhost:8091/api/sms-logs?limit=5
echo
echo "Mock SMS gateway messages:"
curl -s http://localhost:8090/api/messages
echo

#!/bin/sh
set -eu

TARGET_HOST="${1:-snmp_device_1}"
COMMUNITY="${2:-public}"
ITERATIONS="${3:-400}"
SLEEP_SECONDS="${4:-0.05}"

echo "Generating SNMP burst traffic against ${TARGET_HOST} with community ${COMMUNITY}"
echo "Iterations: ${ITERATIONS}"
echo "Delay per iteration: ${SLEEP_SECONDS}s"

INDEX=1
while [ "$INDEX" -le "$ITERATIONS" ]; do
  snmpwalk -v2c -c "$COMMUNITY" -Oqv "$TARGET_HOST" 1.3.6.1.2.1.1 >/dev/null 2>&1 || true
  snmpwalk -v2c -c "$COMMUNITY" -Oqv "$TARGET_HOST" 1.3.6.1.2.1.2.2 >/dev/null 2>&1 || true
  snmpwalk -v2c -c "$COMMUNITY" -Oqv "$TARGET_HOST" 1.3.6.1.2.1.31.1.1 >/dev/null 2>&1 || true
  INDEX=$((INDEX + 1))
  sleep "$SLEEP_SECONDS"
done

echo "SNMP burst complete"

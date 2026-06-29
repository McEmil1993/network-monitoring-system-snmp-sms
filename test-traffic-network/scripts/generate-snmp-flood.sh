#!/bin/sh
set -eu

TARGET_HOST="${1:-snmp_device_1}"
COMMUNITY="${2:-public}"

echo "Starting continuous SNMP flood against ${TARGET_HOST}"
echo "Press Ctrl + C to stop"

while true; do
  snmpwalk -v2c -c "$COMMUNITY" -Oqv "$TARGET_HOST" 1.3.6.1.2.1.1 >/dev/null 2>&1 || true
  snmpwalk -v2c -c "$COMMUNITY" -Oqv "$TARGET_HOST" 1.3.6.1.2.1.2.2 >/dev/null 2>&1 || true
  snmpwalk -v2c -c "$COMMUNITY" -Oqv "$TARGET_HOST" 1.3.6.1.2.1.31.1.1 >/dev/null 2>&1 || true
done

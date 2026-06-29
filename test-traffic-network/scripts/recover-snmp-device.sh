#!/bin/sh
set -eu

echo "Starting snmp_device_1"
docker start snmp_device_1 >/dev/null

echo "Waiting 8 seconds for the poller to mark the device online again"
sleep 8

echo "Recent alerts:"
curl -s http://localhost:8091/api/alerts?limit=5
echo

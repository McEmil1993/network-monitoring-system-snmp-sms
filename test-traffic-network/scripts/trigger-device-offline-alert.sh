#!/bin/sh
set -eu

echo "Stopping snmp_device_1 to trigger offline alert"
docker stop snmp_device_1 >/dev/null

echo "Waiting 12 seconds for poller + worker + alert pipeline"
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

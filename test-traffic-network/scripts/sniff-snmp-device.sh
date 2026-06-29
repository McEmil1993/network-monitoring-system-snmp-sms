#!/bin/sh
set -eu

FILTER="${1:-udp port 161}"

echo "Sniffing packets inside snmp_device_1 namespace"
echo "Filter: ${FILTER}"
echo "Press Ctrl + C to stop"

tcpdump -n -tttt -i any "$FILTER"

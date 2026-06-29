#!/bin/sh
set -eu

THRESHOLD="${1:-100}"
COOLDOWN="${2:-5}"

echo "Setting high_traffic threshold to ${THRESHOLD} bps and cooldown to ${COOLDOWN}s"

docker exec network-monitoring-mysql mariadb \
  -usnmp_user \
  -psnmp_password \
  network_monitoring \
  -e "UPDATE alert_rules SET threshold_value=${THRESHOLD}, cooldown_seconds=${COOLDOWN} WHERE rule_key='high_traffic'; SELECT rule_key, threshold_value, cooldown_seconds FROM alert_rules WHERE rule_key='high_traffic';"

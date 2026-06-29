#!/bin/sh
set -eu

echo "Resetting alert rule thresholds to seeded defaults"

docker exec network-monitoring-mysql mariadb \
  -usnmp_user \
  -psnmp_password \
  network_monitoring \
  -e "UPDATE alert_rules SET threshold_value=NULL, cooldown_seconds=300 WHERE rule_key='device_offline'; UPDATE alert_rules SET threshold_value=1000000, cooldown_seconds=300 WHERE rule_key='high_traffic'; SELECT rule_key, threshold_value, cooldown_seconds FROM alert_rules ORDER BY rule_key;"

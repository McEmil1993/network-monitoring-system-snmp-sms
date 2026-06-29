#!/bin/sh
set -eu

echo "Backend alerts:"
curl -s http://localhost:8091/api/alerts?limit=10
echo
echo "Backend SMS logs:"
curl -s http://localhost:8091/api/sms-logs?limit=10
echo
echo "Mock SMS gateway payloads:"
curl -s http://localhost:8090/api/messages
echo

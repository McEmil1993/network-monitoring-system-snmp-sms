FROM debian:bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends snmpd \
  && rm -rf /var/lib/apt/lists/*

EXPOSE 161/udp

CMD ["snmpd", "-f", "-Lo", "-C", "-c", "/etc/snmp/snmpd.conf"]


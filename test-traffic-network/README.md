# Test Traffic Network

Ito ang dedicated test toolkit para makita mo nang live ang updates sa `Device / Status / Uptime / Traffic` table at para ma-check mo rin kung `sino ang pumapasok` at `sino ang lumalabas` sa simulated SNMP device.

## Goal

Gamit ito para sa dalawang test:

1. `Traffic movement test`
   Kapag nag-generate ka ng SNMP burst/flood traffic, dapat gagalaw ang `IN` at `OUT` values sa frontend nang hindi nagre-refresh.

2. `Who enters / who exits test`
   Makikita mo ang source IP, destination IP, protocol, at port ng traffic na tumatama sa `snmp_device_1`.

## Important Limitation

Ang current system mo ay `SNMP-based monitoring`.

Ibig sabihin:

- kayang ipakita ng `Traffic` column ang interface traffic volume
- kayang ipakita ng packet capture ang `source -> destination`
- pero hindi nito directly masasabi ang human identity o username ng source

Kung gusto mo ng mas advanced na "sino talaga ang dumadaan sa network" sa production, kailangan mo ng isa sa mga ito:

- `NetFlow / sFlow / IPFIX`
- router/firewall logs
- IDS/IPS
- packet inspection appliance

Para sa local testing, sapat na ang toolkit na ito para makita:

- may pumapasok bang traffic
- anong host ang tumatama sa device
- anong protocol at port ang gamit

## Prerequisites

Dapat naka-up na ang mga ito bago ka mag-test:

- `snmp_device_1`
- `backend`
- `frontend`
- `snmp-poller`

At dapat existing na ang Docker network:

```powershell
docker network create snmp_network
```

## Start The Test Toolkit

```powershell
docker compose -f test-traffic-network/docker-compose.yml up -d --build
```

Magkakaroon ka ng dalawang helper containers:

- `network-monitoring-traffic-toolkit`
- `network-monitoring-snmp-sniffer`

## Test 1: Make The Traffic Move Live

Open mo ang frontend sa `Devices` page. Dapat makikita mo ang row ng:

- `Docker SNMP Device 1`
- endpoint: `snmp_device_1:161`

Pagkatapos, mag-run ka ng burst traffic:

```powershell
docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-burst.sh
```

Default behavior nito:

- target: `snmp_device_1`
- community: `public`
- 400 iterations
- 0.05 second delay bawat ikot

Mas mabigat na burst:

```powershell
docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-burst.sh snmp_device_1 public 1500 0.01
```

Continuous traffic hanggang i-stop mo:

```powershell
docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-flood.sh
```

Expected result:

- gagalaw ang `Traffic`
- mag-uupdate ang `Status`, `Uptime`, `System`, at `last polled` fields kapag may bagong metric cycle
- hindi mo na kailangang i-refresh ang browser dahil naka-`socket.io` na ang backend push

## Test 2: See Who Enters And Who Exits

Ito ang sniffer command para makita ang SNMP packets na tumatama sa `snmp_device_1`:

```powershell
docker exec network-monitoring-snmp-sniffer sh /workspace/scripts/sniff-snmp-device.sh
```

Expected sample output:

```text
2026-05-04 20:10:11.123456 eth0  In  IP 172.20.0.12.45822 > 172.20.0.10.161:  C=public GetNextRequest(...)
2026-05-04 20:10:11.123900 eth0  Out IP 172.20.0.10.161 > 172.20.0.12.45822:  GetResponse(...)
```

Paano basahin:

- `172.20.0.12` = source container / host na pumasok
- `172.20.0.10` = `snmp_device_1`
- `In` = papasok sa device
- `Out` = palabas galing sa device

Kung gusto mo broader filter:

```powershell
docker exec -it network-monitoring-snmp-sniffer sh /workspace/scripts/sniff-snmp-device.sh "host snmp_device_1 or udp port 161 or icmp or tcp"
```

## Suggested Test Flow

### Real-time UI test

1. Buksan ang `http://localhost:5180/devices`
2. Hanapin ang row ng `Docker SNMP Device 1`
3. Patakbuhin ang `generate-snmp-burst.sh`
4. Obserbahan kung tumataas / nagbabago ang `IN` at `OUT`

### Traffic source/destination test

1. Start `sniff-snmp-device.sh`
2. Sa ibang terminal, patakbuhin ang `generate-snmp-flood.sh`
3. Obserbahan ang `source IP -> destination IP`
4. I-stop pareho gamit ang `Ctrl + C`

## Test 3: Generate Data For Alerts And SMS Logs

Kung walang laman ang:

- `Alert Queue > Alerts`
- `SMS Delivery > SMS Logs`

normal iyon hanggang wala pang na-trigger na alert rule.

Ang easiest controlled tests ay:

1. `high traffic alert`
2. `device offline alert`

### High Traffic Alert Test

By default, mataas ang seed threshold:

- `high_traffic = 1,000,000 bps`

Para mas madaling mag-generate ng demo/test data, gamitin ang helper script na ito:

```bash
sh test-traffic-network/scripts/trigger-high-traffic-alert.sh
```

Ang ginagawa nito:

- binababa ang `high_traffic` threshold sa `100 bps`
- binababa ang cooldown sa `5s`
- nagpapatakbo ng SNMP burst traffic
- naghihintay ng kaunti para sa poller + backend write cycle
- pinapakita ang latest alerts at SMS logs

Custom threshold example:

```bash
sh test-traffic-network/scripts/trigger-high-traffic-alert.sh 80 5 2500 0.002
```

Expected result:

- may bagong row sa `Alerts`
- may bagong row sa `SMS Logs`
- may bagong payload sa mock SMS gateway

### Device Offline Alert Test

Ito ang direct test para sa `device_offline` rule:

```bash
sh test-traffic-network/scripts/trigger-device-offline-alert.sh
```

Ang ginagawa nito:

- tine-temporarily stop ang `snmp_device_1`
- naghihintay para ma-detect ng poller ang offline state
- chine-check ang alerts at SMS logs

Para ibalik ang simulator:

```bash
sh test-traffic-network/scripts/recover-snmp-device.sh
```

### View Latest Alerts And SMS Anytime

```bash
sh test-traffic-network/scripts/show-alerts-and-sms.sh
```

### Reset Alert Rules To Default

Kapag tapos ka na sa testing at gusto mong ibalik sa seeded defaults:

```bash
sh test-traffic-network/scripts/reset-alert-thresholds.sh
```

Ibinabalik nito ang:

- `device_offline cooldown = 300`
- `high_traffic threshold = 1000000`
- `high_traffic cooldown = 300`

## How To Simulate Suspicious Traffic

Ang easiest suspicious pattern na puwede mong makita sa test setup na ito ay:

- sobrang daming sunod-sunod na SNMP requests
- very frequent polling loop
- repeated inbound requests from one source

Example:

```powershell
docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-burst.sh snmp_device_1 public 5000 0
```

Kapag ginawa mo ito:

- lalaki ang inbound/outbound counters
- makikita mo sa sniffer ang burst ng requests
- puwede mong i-observe kung tatama sa `high traffic` alert threshold mo

## What This Toolkit Can Confirm

- gumagana ang real-time frontend updates
- may pumapasok na traffic sa monitored device
- may lumalabas na response traffic sa monitored device
- makikita mo ang source and destination IP/port
- makikita mo kung abnormal ang request volume

## What This Toolkit Cannot Fully Confirm

- tunay na end-user identity
- application-level user session identity
- lateral movement visibility sa buong real network
- full intrusion detection

Para diyan, kailangan mo ng:

- router/firewall telemetry
- NetFlow/sFlow/IPFIX
- IDS/IPS
- SIEM / log correlation

## Stop The Test Toolkit

```powershell
docker compose -f test-traffic-network/docker-compose.yml down
```

## Quick Commands

Start toolkit:

```powershell
docker compose -f test-traffic-network/docker-compose.yml up -d --build
```

Burst traffic:

```powershell
docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-burst.sh
```

Continuous traffic:

```powershell
docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-flood.sh
```

See who enters/exits:

```powershell
docker exec network-monitoring-snmp-sniffer sh /workspace/scripts/sniff-snmp-device.sh
```

## Git Bash Note

Kung Git Bash ang gamit mo at nagpa-path convert ang `/workspace/...`, gamitin ito:

```bash
MSYS_NO_PATHCONV=1 docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-flood.sh
MSYS_NO_PATHCONV=1 docker exec network-monitoring-traffic-toolkit sh /workspace/scripts/generate-snmp-burst.sh
MSYS_NO_PATHCONV=1 docker exec network-monitoring-snmp-sniffer sh /workspace/scripts/sniff-snmp-device.sh
```

Trigger high traffic alert:

```bash
sh test-traffic-network/scripts/trigger-high-traffic-alert.sh
```

Trigger offline alert:

```bash
sh test-traffic-network/scripts/trigger-device-offline-alert.sh
```

Recover SNMP device:

```bash
sh test-traffic-network/scripts/recover-snmp-device.sh
```

Show alerts and SMS:

```bash
sh test-traffic-network/scripts/show-alerts-and-sms.sh
```

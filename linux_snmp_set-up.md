# Linux SNMP Setup Guide

Ito ang step-by-step guide para i-enable ang SNMP sa:

- Ubuntu
- Debian
- Rocky Linux
- AlmaLinux
- RHEL
- CentOS

Goal nito:

- ma-install ang SNMP agent/service
- ma-verify na may listener sa `UDP 161`
- ma-configure ang community
- ma-limit sa allowed source IP
- ma-allow ang inbound at outbound gamit ang `iptables`
- ma-test sa SNMP monitoring app

## Important Notes

- Kailangan `sudo` access.
- Ang app mo ay gumagamit ng `SNMP v2c`, kaya `community string` ang kailangan.
- For testing, puwede ang `public`, pero mas safe ang sariling test community.
- Read-only monitoring lang ang recommended.
- Maraming default Linux installs ang naka-bind lang sa `127.0.0.1`, kaya kailangan ito baguhin para ma-poll remotely.

## 1. What the App Needs

Para maging `online` sa app, kailangan:

- may `snmpd` service
- may listener sa `UDP 161`
- tama ang `rocommunity`
- open ang firewall for `UDP 161`
- allowed ang monitoring source IP

## 2. Ubuntu / Debian

### Install

```bash
sudo apt update
sudo apt install -y snmpd snmp
```

### Backup config

```bash
sudo cp /etc/snmp/snmpd.conf /etc/snmp/snmpd.conf.bak
```

### Minimal working config

I-edit ang:

- `/etc/snmp/snmpd.conf`

Sample:

```conf
sysLocation    Lab
sysContact     Admin
sysServices    72

agentaddress udp:161
rocommunity public
```

Mas safe na version with source restriction:

```conf
sysLocation    Lab
sysContact     Admin
sysServices    72

agentaddress udp:161
rocommunity public 192.168.254.50
```

Kung buong subnet ang gusto mo:

```conf
rocommunity public 192.168.254.0/24
```

Important:

- alisin o palitan ang old line na tulad ng `agentaddress udp:127.0.0.1:161`
- kung local-only pa rin iyan, hindi sasagot ang host sa monitoring app

### Restart and enable

```bash
sudo systemctl enable snmpd
sudo systemctl restart snmpd
sudo systemctl status snmpd
```

### Verify listener

```bash
sudo ss -lunp | grep :161
```

## 3. Rocky Linux / AlmaLinux / RHEL / CentOS

### Install

Sa newer systems:

```bash
sudo dnf install -y net-snmp net-snmp-utils
```

Sa older CentOS/RHEL:

```bash
sudo yum install -y net-snmp net-snmp-utils
```

### Backup config

```bash
sudo cp /etc/snmp/snmpd.conf /etc/snmp/snmpd.conf.bak
```

### Minimal working config

I-edit ang:

- `/etc/snmp/snmpd.conf`

Sample:

```conf
sysLocation    Lab
sysContact     Admin

agentaddress udp:161
rocommunity public
```

Mas safe na version:

```conf
sysLocation    Lab
sysContact     Admin

agentaddress udp:161
rocommunity public 192.168.254.50
```

O subnet:

```conf
rocommunity public 192.168.254.0/24
```

### Restart and enable

```bash
sudo systemctl enable snmpd
sudo systemctl restart snmpd
sudo systemctl status snmpd
```

### Verify listener

```bash
sudo ss -lunp | grep :161
```

## 4. iptables Rules

Ayaw mong gumamit ng `ufw`, kaya ito ang `iptables` examples.

Example assumptions:

- SNMP server IP: `192.168.254.120`
- monitoring host IP: `192.168.254.50`
- protocol: `UDP`
- SNMP port: `161`

### Allow established traffic first

```bash
sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo iptables -A OUTPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
```

### Allow inbound SNMP only from the monitoring host

```bash
sudo iptables -A INPUT -p udp -s 192.168.254.50 --dport 161 -j ACCEPT
```

### Allow outbound SNMP replies only to the monitoring host

```bash
sudo iptables -A OUTPUT -p udp -d 192.168.254.50 --sport 161 -j ACCEPT
```

### Optional subnet-based rule

Kung monitoring subnet ang gusto mo instead of single IP:

```bash
sudo iptables -A INPUT -p udp -s 192.168.254.0/24 --dport 161 -j ACCEPT
sudo iptables -A OUTPUT -p udp -d 192.168.254.0/24 --sport 161 -j ACCEPT
```

### View rules

```bash
sudo iptables -L -n -v
```

### Save rules

Ubuntu/Debian:

```bash
sudo apt install -y iptables-persistent
sudo netfilter-persistent save
```

RHEL/Rocky/Alma/CentOS:

Depende sa image mo, puwede mong gamitin ang:

```bash
sudo service iptables save
```

Kung wala ang legacy save service, gamitin ang distro-approved persistence method sa environment mo.

## 5. Local and Remote Test

### Local SNMP walk on the same host

```bash
snmpwalk -v2c -c public 127.0.0.1 1.3.6.1.2.1.1
```

### Remote SNMP walk from another host

```bash
snmpwalk -v2c -c public 192.168.254.120 1.3.6.1.2.1.1
```

Kapag may output:

- buhay ang `snmpd`
- tama ang community
- tama ang bind
- tama ang firewall

## 6. Add the Device to the Monitoring App

Example values:

- `Device Name`: `My Linux Host`
- `IP / Host`: `192.168.254.120`
- `Port`: `161`
- `Community`: `public` or your configured community
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Polling`: `Active`

## 7. Verify in the App

Pag tama ang setup:

- magiging `online`
- may lalabas na `System`
- may lalabas na `Uptime`
- may lalabas na `Traffic`

Kung `offline` pa rin at may error na:

`No SNMP response received before timeout`

check:

1. `systemctl status snmpd`
2. `ss -lunp | grep :161`
3. `cat /etc/snmp/snmpd.conf`
4. `iptables -L -n -v`
5. local `snmpwalk`
6. remote `snmpwalk`

## 8. Safe Test Order

Recommended order:

1. test muna sa simulator:
   - `127.0.0.1:1611`
2. test sa Docker SNMP device:
   - `snmp_device_1:161`
3. then sariling Linux host:
   - `192.168.x.x:161`

## 9. Quick Commands Summary

### Ubuntu / Debian

```bash
sudo apt update
sudo apt install -y snmpd snmp
sudo systemctl enable snmpd
sudo systemctl restart snmpd
sudo systemctl status snmpd
sudo ss -lunp | grep :161
sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo iptables -A OUTPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo iptables -A INPUT -p udp -s 192.168.254.50 --dport 161 -j ACCEPT
sudo iptables -A OUTPUT -p udp -d 192.168.254.50 --sport 161 -j ACCEPT
snmpwalk -v2c -c public 127.0.0.1 1.3.6.1.2.1.1
```

### Rocky / Alma / RHEL / CentOS

```bash
sudo dnf install -y net-snmp net-snmp-utils
sudo systemctl enable snmpd
sudo systemctl restart snmpd
sudo systemctl status snmpd
sudo ss -lunp | grep :161
sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo iptables -A OUTPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo iptables -A INPUT -p udp -s 192.168.254.50 --dport 161 -j ACCEPT
sudo iptables -A OUTPUT -p udp -d 192.168.254.50 --sport 161 -j ACCEPT
snmpwalk -v2c -c public 127.0.0.1 1.3.6.1.2.1.1
```

# Flexible SNMP Poller Guide

Ito ang guide para sa bagong flexible device support ng `snmp-poller`.

Covered dito:

- anong klaseng devices ang supported
- paano pumipili ng interface ang poller
- paano gamitin ang `device_type`, `vendor`, at `preferred_interface`
- paano ito paganahin sa app

## 1. Goal

Ang poller ay hindi na lang para sa:

- Docker SNMP simulator
- MikroTik
- generic router

May dagdag na metadata na ngayon para mas tama ang polling behavior sa:

- server
- router
- switch
- firewall
- wireless device
- virtual host
- other SNMP-capable device

## 2. New Device Fields

May bagong fields na sa `devices` table at sa Add/Edit Device form:

- `device_type`
- `vendor`
- `preferred_interface`

### Meaning

`device_type`

- mataas na classification ng target device
- examples:
  - `server`
  - `router`
  - `switch`
  - `firewall`
  - `wireless`
  - `virtual`
  - `other`

`vendor`

- optional vendor hint
- examples:
  - `MikroTik`
  - `Cisco`
  - `Fortinet`
  - `Ubiquiti`
  - `TP-Link`
  - `Huawei`
  - `Generic`
  - `net-snmp`

`preferred_interface`

- optional exact interface hint
- examples:
  - `eth0`
  - `ether1`
  - `Wi-Fi`
  - `ens160`
  - `wan1`

## 3. How the Poller Chooses the Interface

Ito ang priority order ng poller:

1. `preferred_interface`
2. `profile` preference
3. `device_type` preference
4. `vendor` preference
5. fallback to all usable interfaces

## 4. Matching Behavior

Kapag may `preferred_interface`, ito ang unang ginagamit.

Matching logic:

1. exact case-insensitive match
2. substring match
3. fallback to profile/type/vendor hints
4. kung wala pa rin, aggregate all usable interfaces

Examples:

- `preferred_interface = eth0`
  - exact match sa `eth0`
- `preferred_interface = Wi-Fi`
  - exact or partial match sa SNMP `ifDescr`
- `preferred_interface = wan`
  - puwedeng tumama sa `wan1`

## 5. Current Built-in Hints

### By profile

`docker_snmp`

- prefers `eth0`

`mikrotik`

- prefers `ether1`, `bridge`, `sfp-sfpplus1`

`generic_router`

- no hard preference, fallback path

### By device type

`server`

- prefers names like:
  - `eth0`
  - `ens160`
  - `ens192`
  - `enp0s3`
  - `Wi-Fi`

`router`

- prefers names like:
  - `wan`
  - `ether1`
  - `ge0`
  - `gigabitethernet0/0`
  - `eth0`

`switch`

- prefers names like:
  - `uplink`
  - `ge0`
  - `gi0/1`
  - `gigabitethernet0/1`
  - `eth0`

`firewall`

- prefers names like:
  - `wan1`
  - `port1`
  - `ether1`
  - `external`
  - `eth0`

`wireless`

- prefers names like:
  - `wlan0`
  - `wifi`
  - `wireless`
  - `ath0`

`virtual`

- prefers names like:
  - `eth0`
  - `ens160`

### By vendor

Built-in vendor hints:

- `MikroTik`
- `Cisco`
- `Fortinet`
- `Ubiquiti`
- `TP-Link`
- `Huawei`
- `net-snmp`
- `Generic`

## 6. When To Use preferred_interface

Gamitin ito kapag:

- maraming interfaces ang device
- gusto mo isang NIC lang ang i-monitor
- ayaw mo ng aggregate traffic
- Windows/Linux host ang target mo at specific adapter lang ang mahalaga

Examples:

- Windows laptop:
  - `preferred_interface = Wi-Fi`
- Linux VM:
  - `preferred_interface = ens160`
- MikroTik WAN:
  - `preferred_interface = ether1`
- Fortinet:
  - `preferred_interface = wan1`

## 7. Recommended Add Flow

1. piliin ang tamang `profile`
2. piliin ang tamang `device_type`
3. ilagay ang `vendor`
4. kung alam mo ang target interface, ilagay ang `preferred_interface`
5. save device
6. hintayin ang next poll cycle
7. check ang `Status`, `System`, `Uptime`, at `Traffic`

## 8. When To Leave preferred_interface Blank

Puwede mo itong iwanang blank kung:

- gusto mo muna ng broad test
- iisa lang ang usable interface
- hindi mo pa alam ang exact SNMP `ifDescr`
- okay lang sa iyo ang aggregate traffic

## 9. Best Practice Per Device Class

`server`

- set `device_type = server`
- set `vendor = Generic` or actual vendor
- set `preferred_interface` kung gusto mo isang NIC lang

`router`

- set `device_type = router`
- set real vendor
- set `preferred_interface` sa WAN or monitored uplink

`switch`

- set `device_type = switch`
- use uplink interface if possible

`firewall`

- set `device_type = firewall`
- set vendor
- use `wan1`, `port1`, or actual external interface

`wireless`

- set `device_type = wireless`
- set `preferred_interface` sa radio/uplink interface if known

## 10. Limitations

Current implementation does not yet add:

- SNMP v3
- per-device custom OID mapping
- vendor-specific full OID libraries
- live interface discovery UI

Current implementation does add:

- better interface targeting
- better host classification
- vendor hinting

## 11. How To Make It Work Well

For best results:

1. use correct SNMP community
2. use correct device type
3. use real vendor name when known
4. use `preferred_interface` for multi-interface devices
5. verify the device exposes standard IF-MIB counters

## 12. Example Outcome

Without `preferred_interface`:

- Linux host may show aggregate traffic from multiple NICs

With `preferred_interface = ens160`:

- poller prefers that interface
- traffic reading becomes more relevant to the monitored link

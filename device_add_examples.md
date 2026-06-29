# Device Add Examples Guide

Ito ang step-by-step guide kung paano mag-add ng devices gamit ang bagong fields:

- `device_type`
- `vendor`
- `preferred_interface`

## 1. General Steps

1. Open `Devices`
2. Click `Add device`
3. Fill in:
   - `Device Name`
   - `IP / Host`
   - `Port`
   - `Community`
   - `SNMP Version`
   - `Profile`
   - `Device Type`
   - `Vendor`
   - `Preferred Interface`
   - `Polling`
4. Click `Create device`
5. Wait for the next poll cycle
6. Check if the device becomes `online`

## 2. Docker SNMP Simulator

- `Device Name`: `Docker SNMP Device 1`
- `IP / Host`: `snmp_device_1`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `docker_snmp`
- `Device Type`: `virtual`
- `Vendor`: `net-snmp`
- `Preferred Interface`: `eth0`
- `Polling`: `Active`

## 3. Local Docker Port Test

- `Device Name`: `Local Test Device 1611`
- `IP / Host`: `127.0.0.1`
- `Port`: `1611`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `docker_snmp`
- `Device Type`: `virtual`
- `Vendor`: `net-snmp`
- `Preferred Interface`: `eth0`
- `Polling`: `Active`

## 4. Windows Laptop or PC

Example:

- `Device Name`: `My Laptop WiFi`
- `IP / Host`: `192.168.254.104`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Device Type`: `server`
- `Vendor`: `Generic`
- `Preferred Interface`: `Wi-Fi`
- `Polling`: `Active`

Use this only if:

- Windows SNMP is installed
- `SNMP` service is running
- `UDP 161` is open

## 5. Ubuntu or Debian Server

Example:

- `Device Name`: `Ubuntu App Server`
- `IP / Host`: `192.168.254.120`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Device Type`: `server`
- `Vendor`: `Generic`
- `Preferred Interface`: `ens160`
- `Polling`: `Active`

If you do not know the exact NIC name yet:

- leave `Preferred Interface` blank first
- test
- refine later

## 6. MikroTik Router

- `Device Name`: `MikroTik Router`
- `IP / Host`: `192.168.88.1`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `mikrotik`
- `Device Type`: `router`
- `Vendor`: `MikroTik`
- `Preferred Interface`: `ether1`
- `Polling`: `Active`

## 7. Cisco Router

- `Device Name`: `Cisco Edge Router`
- `IP / Host`: `192.168.254.1`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Device Type`: `router`
- `Vendor`: `Cisco`
- `Preferred Interface`: `GigabitEthernet0/0`
- `Polling`: `Active`

## 8. Fortinet Firewall

- `Device Name`: `FortiGate WAN`
- `IP / Host`: `192.168.254.2`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Device Type`: `firewall`
- `Vendor`: `Fortinet`
- `Preferred Interface`: `wan1`
- `Polling`: `Active`

## 9. Ubiquiti Device

- `Device Name`: `Ubiquiti Gateway`
- `IP / Host`: `192.168.254.3`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Device Type`: `router`
- `Vendor`: `Ubiquiti`
- `Preferred Interface`: `eth0`
- `Polling`: `Active`

## 10. TP-Link Switch

- `Device Name`: `TP-Link Core Switch`
- `IP / Host`: `192.168.254.4`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Device Type`: `switch`
- `Vendor`: `TP-Link`
- `Preferred Interface`: `uplink`
- `Polling`: `Active`

## 11. Huawei Switch

- `Device Name`: `Huawei Access Switch`
- `IP / Host`: `192.168.254.5`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Device Type`: `switch`
- `Vendor`: `Huawei`
- `Preferred Interface`: `GigabitEthernet0/0/1`
- `Polling`: `Active`

## 12. Wireless Device

- `Device Name`: `Wireless Controller`
- `IP / Host`: `192.168.254.6`
- `Port`: `161`
- `Community`: `public`
- `SNMP Version`: `2c`
- `Profile`: `generic_router`
- `Device Type`: `wireless`
- `Vendor`: `Generic`
- `Preferred Interface`: `wlan0`
- `Polling`: `Active`

## 13. How To Refine a Device Later

Kung online ang device pero hindi tama ang traffic reading:

1. Edit the device
2. Leave all SNMP connection settings the same
3. Change only `Preferred Interface`
4. Save
5. Wait for the next poll cycle
6. Check the new `Traffic` values

## 14. What To Do If It Shows Offline

Check in this order:

1. SNMP service/agent is installed
2. host is reachable
3. `UDP 161` is open
4. community is correct
5. device IP is correct
6. profile/device type are reasonable

## 15. Recommended First Test Order

1. Docker simulator
2. local port-mapped simulator
3. Windows/Linux server
4. router
5. firewall
6. switch
7. wireless device

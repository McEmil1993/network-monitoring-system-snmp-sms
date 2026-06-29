# Windows SNMP Setup Guide

Ito ang step-by-step guide para i-enable ang SNMP sa:

- Windows 10
- Windows 11
- Windows Server

Goal nito:

- ma-install ang SNMP service
- ma-verify na may listener sa `UDP 161`
- ma-configure ang community
- ma-test sa SNMP monitoring app

## Important Notes

- Kailangan `Run as administrator` ang PowerShell o Windows Terminal.
- `SNMP` sa Windows ay deprecated, pero available pa sa maraming builds.
- Para sa app mo, `SNMP.Client` ang required.
- `WMI-SNMP-Provider` ay optional lang.
- Ang pag-install nito ay normally hindi nakakaapekto sa BitLocker.

## 1. Windows 10 / Windows 11

### Option A: GUI install

1. Buksan ang `Settings`
2. Pumunta sa `System`
3. Pumunta sa `Optional features`
4. Click `View features`
5. Hanapin:
   - `Simple Network Management Protocol (SNMP)`
   - optional: `WMI SNMP Provider`
6. Click `Next`
7. Click `Install`

### Option B: PowerShell install

Buksan ang `PowerShell` as Administrator, then:

```powershell
Get-WindowsCapability -Online | Where-Object Name -like '*SNMP*'
```

Expected candidate:

```text
SNMP.Client~~~~0.0.1.0
WMI-SNMP-Provider.Client~~~~0.0.1.0
```

Install the required SNMP client:

```powershell
Add-WindowsCapability -Online -Name "SNMP.Client~~~~0.0.1.0"
```

Optional only:

```powershell
Add-WindowsCapability -Online -Name "WMI-SNMP-Provider.Client~~~~0.0.1.0"
```

## 2. Windows Server

### Option A: PowerShell

Run as Administrator:

```powershell
Get-WindowsFeature | Where-Object Name -like '*SNMP*'
Install-WindowsFeature -Name SNMP-Service
```

Kung available at kailangan mo rin ang provider:

```powershell
Install-WindowsFeature -Name RSAT-SNMP
```

### Option B: Server Manager

1. Open `Server Manager`
2. Click `Manage`
3. Click `Add Roles and Features`
4. Choose `Role-based or feature-based installation`
5. Piliin ang server
6. Sa `Features`, hanapin ang `SNMP Service`
7. Install

## 3. Verify Installation

### Windows 10 / 11 capability state

```powershell
Get-WindowsCapability -Online -Name "SNMP.Client~~~~0.0.1.0"
```

Expected:

```text
State : Installed
```

### Check service

```powershell
Get-Service SNMP
```

Expected:

- may lalabas na `SNMP`
- ideally `Running`

Kung installed pero hindi started:

```powershell
Start-Service SNMP
Set-Service -Name SNMP -StartupType Automatic
```

### Check listener on UDP 161

```powershell
netstat -ano -p udp | findstr :161
```

## 4. Configure Community

Kailangan tugma ang app community at Windows SNMP community.

Typical test example:

- community: `public`
- SNMP version: `2c`

Depende sa Windows build, puwede itong i-configure sa:

- `Services`
- `SNMP Service`
- `Properties`
- `Security` tab

I-check ang:

- `Accepted community names`
- add `public` or your preferred test community
- set rights to `READ ONLY`

Kung may `Accept SNMP packets from these hosts`:

- idagdag ang IP ng monitoring host mo
- ito ang recommended para mas secure

Example:

- monitoring host: `192.168.254.104`
- or IP ng Docker/VM host na actual tumatama sa Windows SNMP service

## 5. Firewall Check

Kung running ang SNMP service pero offline pa rin sa app:

```powershell
Get-NetFirewallRule | Where-Object DisplayName -like '*SNMP*'
netstat -ano -p udp | findstr :161
```

Kung kailangan mong gumawa ng allow rule for lab testing:

```powershell
New-NetFirewallRule -DisplayName "SNMP UDP 161 In" -Direction Inbound -Protocol UDP -LocalPort 161 -Action Allow
```

Kung gusto mo lang payagan ang isang source IP:

```powershell
New-NetFirewallRule -DisplayName "SNMP UDP 161 In Restricted" -Direction Inbound -Protocol UDP -LocalPort 161 -RemoteAddress 192.168.254.50 -Action Allow
```

## 6. Add the Device to the Monitoring App

Example for Windows laptop:

- `Device Name`: `My Laptop WiFi`
- `IP / Host`: `192.168.254.104`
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

possible causes:

- hindi naka-start ang `SNMP` service
- mali ang community
- blocked ang `UDP 161`
- walang SNMP listener
- mali ang IP

## 8. Quick Commands Summary

### Windows 10 / 11

```powershell
Get-WindowsCapability -Online | Where-Object Name -like '*SNMP*'
Add-WindowsCapability -Online -Name "SNMP.Client~~~~0.0.1.0"
Get-WindowsCapability -Online -Name "SNMP.Client~~~~0.0.1.0"
Get-Service SNMP
Start-Service SNMP
Set-Service -Name SNMP -StartupType Automatic
netstat -ano -p udp | findstr :161
```

### Windows Server

```powershell
Get-WindowsFeature | Where-Object Name -like '*SNMP*'
Install-WindowsFeature -Name SNMP-Service
Get-Service SNMP
Start-Service SNMP
Set-Service -Name SNMP -StartupType Automatic
netstat -ano -p udp | findstr :161
```

## References

- Windows client SNMP install guidance:
  - https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/cannot-install-snmp-wmisnmpprovider
- Add-WindowsCapability cmdlet:
  - https://learn.microsoft.com/en-us/powershell/module/dism/add-windowscapability?view=windowsserver2022-ps
- SNMP agent service background:
  - https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-snmp-agent-service
- Install-WindowsFeature cmdlet:
  - https://learn.microsoft.com/en-us/powershell/module/servermanager/install-windowsfeature?view=windowsserver2025-ps

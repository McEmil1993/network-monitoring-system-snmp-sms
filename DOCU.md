# Local Dev Guide

Ito ang dev setup para sa `npm run dev` ng frontend at backend. Hindi muna naka-Docker ang dalawang iyon. Docker muna ang database, phpMyAdmin, SNMP simulator, SMS mock, at optional na `snmp-poller`.

## Port Plan

Ito ang safe local ports base sa active ports na binigay mo:

- Frontend Vite: `5180`
- Backend API: `8091`
- MariaDB Docker: `3306`
- phpMyAdmin Docker: `8081`
- SMS Mock Docker: `8090`
- SNMP simulator UDP: `1611`

Mga iniwasang ports:

- `5050`
- `5432`
- `7070`
- `8087`
- `3309`
- `33091`

## Current Metric Flow

Wala nang Redis sa setup na ito.

Actual flow ngayon:

1. `snmp-poller` polls devices every `5s`
2. backend writes directly to `device_metrics`
3. backend broadcasts updates through `socket.io`
4. frontend updates `Devices` at `Dashboard` without refresh
5. backend cron cleanup deletes `device_metrics` older than `7 days`

## Device Guides

For SNMP setup and flexible device targeting, use these docs:

- `windows_snmp_set-up.md`
- `linux_snmp_set-up.md`
- `snmp-poller-flexible-devices.md`
- `device_add_examples.md`

## Recommended Dev Setup

- `frontend` = local via `npm run dev`
- `backend` = local via `npm run dev`
- `database` = Docker
- `phpMyAdmin` = Docker
- `sms-gateway-mock` = Docker
- `snmp-devices` = Docker
- `snmp-poller` = Docker

## 1. Create Shared Docker Network

Run once:

```powershell
docker network create snmp_network
```

## 2. Start Infra Services

### Database

```powershell
docker compose -f database/docker-compose.yml up -d --build
```

### SNMP Device Simulator

```powershell
docker compose -f snmp-devices/docker-compose.yml up -d --build
```

### SMS Mock Gateway

```powershell
docker compose -f sms-gateway-mock/docker-compose.yml up -d --build
```

### SNMP Poller

```powershell
docker compose -f snmp-poller/docker-compose.yml up -d --build
```

Notes:

- default nito ay `BACKEND_API_URL=http://host.docker.internal:8091`
- default poll interval ay `5s`
- kaya tatama ito sa local backend mo na naka-`npm run dev`

## 3. Prepare Backend Local Env

File: `backend/.env`

```env
NODE_ENV=development
PORT=8091

DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=network_monitoring
DB_USER=snmp_user
DB_PASSWORD=snmp_password

METRIC_CLEANUP_INTERVAL_SECONDS=300
DEVICE_METRICS_RETENTION_DAYS=7
SOCKET_BROADCAST_INTERVAL_MS=1000

CORS_ORIGIN=http://localhost:5180

SMS_PROVIDER=mock
SMS_API_URL=http://127.0.0.1:8090/api/messages
SMS_RECIPIENTS=+639170000000,+639180000000

SMS_ANDROID_AUTH_TOKEN=
SMS_ANDROID_DEVICE_ID=
SMS_ANDROID_SIM_SLOT=
```

## 4. Start Backend Locally

```powershell
cd backend
npm install
npm run dev
```

Expected URL:

- `http://localhost:8091/api/health`

Quick test:

```powershell
Invoke-RestMethod http://localhost:8091/api/health
```

## 5. Prepare Frontend Local Env

File: `frontend/.env`

```env
VITE_PORT=5180
VITE_API_BASE_URL=http://localhost:8091/api
```

Optional kung gusto mong explicit ang socket URL:

```env
VITE_SOCKET_URL=http://localhost:8091
```

## 6. Start Frontend Locally

```powershell
cd frontend
npm install
npm run dev
```

Expected URL:

- `http://localhost:5180`

## 7. Login Credentials

- Username: `admin`
- Password: `Admin@123`

## 8. Dev Run Order

1. `docker network create snmp_network`
2. start `database`
3. start `snmp-devices`
4. start `sms-gateway-mock`
5. start `snmp-poller`
6. run local `backend`
7. run local `frontend`

## 9. Commands Summary

### Infra

```powershell
docker compose -f database/docker-compose.yml up -d --build
docker compose -f snmp-devices/docker-compose.yml up -d --build
docker compose -f sms-gateway-mock/docker-compose.yml up -d --build
docker compose -f snmp-poller/docker-compose.yml up -d --build
```

### Backend local

```powershell
cd backend
npm install
npm run dev
```

### Frontend local

```powershell
cd frontend
npm install
npm run dev
```

## 10. Important URLs

- Frontend local dev: `http://localhost:5180`
- Backend local dev: `http://localhost:8091`
- Backend health: `http://localhost:8091/api/health`
- phpMyAdmin: `http://localhost:8081`
- SMS mock: `http://localhost:8090/health`

## 11. If May Port Conflict Pa Rin

```powershell
netstat -ano | findstr :5180
netstat -ano | findstr :8091
netstat -ano | findstr :3306
netstat -ano | findstr :8090
netstat -ano | findstr :8081
```

Kapag may gumagamit:

- frontend: palitan `VITE_PORT`
- backend: palitan `PORT`
- then update `CORS_ORIGIN`
- then update `VITE_API_BASE_URL`
- then update `BACKEND_API_URL` sa `snmp-poller/docker-compose.yml` kung nagpalit ka ng backend port

Example:

```env
# backend/.env
PORT=8093
CORS_ORIGIN=http://localhost:5182
```

```env
# frontend/.env
VITE_PORT=5182
VITE_API_BASE_URL=http://localhost:8093/api
VITE_SOCKET_URL=http://localhost:8093
```

## 12. Stop Commands

### Stop local frontend/backend

Press `Ctrl + C` sa terminal nila.

### Stop Docker infra

```powershell
docker compose -f snmp-poller/docker-compose.yml down
docker compose -f sms-gateway-mock/docker-compose.yml down
docker compose -f snmp-devices/docker-compose.yml down
docker compose -f database/docker-compose.yml down
```

## 13. Notes

- Hindi naka-Docker ang frontend at backend sa guide na ito.
- Ang `snmp-poller` puwedeng manatiling Docker para hindi ka na mag-local Python setup.
- Direct MySQL insert na ulit ang metrics path.
- Ang realtime UI updates ay galing sa backend `socket.io`.
- Ang cleanup job ay nasa backend process mismo at nagde-delete ng `device_metrics` older than `7 days`.

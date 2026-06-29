# Development of a Network Monitoring System Using SNMP with SMS Alert Notification

This repository contains a complete multi-service monitoring system built with:

- React + Vite + Tailwind CSS + Axios + Recharts
- Node.js + Express + TypeScript REST API
- Python 3 SNMP poller using `pysnmp`
- MySQL / MariaDB with phpMyAdmin
- Docker and Docker Compose

## Guides

- Windows SNMP setup: `windows_snmp_set-up.md`
- Linux SNMP setup: `linux_snmp_set-up.md`
- Flexible poller behavior: `snmp-poller-flexible-devices.md`
- Add-device examples: `device_add_examples.md`

## Services

- `frontend`: Dashboard and device management UI
- `backend`: REST API, alert engine, SMS integration, dashboard aggregation, Socket.IO realtime updates, and `device_metrics` retention cleanup
- `database`: MariaDB and phpMyAdmin
- `snmp-poller`: Python polling worker
- `snmp-devices`: SNMP simulator container
- `sms-gateway-mock`: Mock SMS HTTP API

## Docker network

Create the shared external network once:

```bash
docker network create snmp_network
```

## Run order

You asked not to auto-run the stack, so these are the manual commands:

1. Start the database stack:

```bash
docker compose -f database/docker-compose.yml up -d --build
```

2. Start the SNMP simulator devices:

```bash
docker compose -f snmp-devices/docker-compose.yml up -d --build
```

3. Start the SMS mock gateway:

```bash
docker compose -f sms-gateway-mock/docker-compose.yml up -d --build
```

4. Start the backend API:

```bash
docker compose -f backend/docker-compose.yml up -d --build
```

5. Start the SNMP poller:

```bash
docker compose -f snmp-poller/docker-compose.yml up -d --build
```

6. Start the frontend:

```bash
docker compose -f frontend/docker-compose.yml up -d --build
```

Or launch everything from the root:

```bash
docker compose up -d --build
```

## Local backend and frontend development

The Docker build runs the production-style containers. For active development, you can run the backend and frontend with `npm run dev` on your host machine, while keeping the database, SNMP simulator, and SMS mock gateway in Docker.

1. Start the shared Docker dependencies:

```bash
docker network create snmp_network
docker compose -f database/docker-compose.yml up -d --build
docker compose -f snmp-devices/docker-compose.yml up -d --build
docker compose -f sms-gateway-mock/docker-compose.yml up -d --build
```

2. Start the backend locally:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The local backend listens on `http://localhost:8091` by default.

3. Start the frontend locally in another terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The local frontend listens on `http://localhost:5180` by default and calls the local backend at `http://localhost:8091/api`.

If you prefer Docker for the backend and frontend too, use the Docker run order above instead of `npm run dev`.

## Default access points

- Frontend in Docker: `http://localhost:5173`
- Backend API in Docker: `http://localhost:8080`
- Frontend in local dev: `http://localhost:5180`
- Backend API in local dev: `http://localhost:8091`
- phpMyAdmin: `http://localhost:8081`
- SMS mock gateway: `http://localhost:8090`

## Seeded SNMP devices

The database seeds these entries:

- `snmp_device_1:161`
- `127.0.0.1:1611`
- `127.0.0.1:1612`
- `127.0.0.1:1613`
- `192.168.88.1:161`

Switching from simulator to a real MikroTik device only requires editing the device record in the UI or database. The poller reads device settings from the database through the backend API.

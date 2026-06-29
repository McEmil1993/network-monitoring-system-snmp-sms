import type { Server as HttpServer } from 'http'

import { Server as SocketIOServer, type Socket } from 'socket.io'

import { env } from '../config/env'
import { getDashboardSummary } from '../modules/dashboard/dashboard.service'
import { listDevices } from '../modules/devices/devices.service'

let io: SocketIOServer | null = null
let broadcastInterval: NodeJS.Timeout | null = null
let lastDeviceSnapshotHash = ''
let lastDashboardSnapshotHash = ''

function getSnapshotHash(payload: unknown) {
  return JSON.stringify(payload)
}

async function loadDeviceSnapshot() {
  return listDevices()
}

async function loadDashboardSnapshot() {
  return getDashboardSummary()
}

async function emitDevicesSnapshotTo(socket: Socket) {
  const devices = await loadDeviceSnapshot()
  socket.emit('devices:update', devices)
}

async function emitDashboardSnapshotTo(socket: Socket) {
  const dashboard = await loadDashboardSnapshot()
  socket.emit('dashboard:update', dashboard)
}

export async function broadcastDevicesSnapshot(force = false) {
  if (!io) {
    return
  }

  const devices = await loadDeviceSnapshot()
  const nextHash = getSnapshotHash(devices)

  if (!force && nextHash === lastDeviceSnapshotHash) {
    return
  }

  lastDeviceSnapshotHash = nextHash
  io.emit('devices:update', devices)
}

export async function broadcastDashboardSnapshot(force = false) {
  if (!io) {
    return
  }

  const dashboard = await loadDashboardSnapshot()
  const nextHash = getSnapshotHash(dashboard)

  if (!force && nextHash === lastDashboardSnapshotHash) {
    return
  }

  lastDashboardSnapshotHash = nextHash
  io.emit('dashboard:update', dashboard)
}

export function initializeSocketServer(server: HttpServer) {
  if (io) {
    return io
  }

  io = new SocketIOServer(server, {
    cors: {
      origin: env.corsOrigin,
      credentials: true,
    },
  })

  io.on('connection', (socket) => {
    void emitDevicesSnapshotTo(socket)
    void emitDashboardSnapshotTo(socket)
  })

  return io
}

export function startRealtimeBroadcastLoop() {
  if (broadcastInterval) {
    return
  }

  broadcastInterval = setInterval(() => {
    void broadcastDevicesSnapshot()
    void broadcastDashboardSnapshot()
  }, env.socketBroadcastIntervalMs)
}

export function stopRealtimeBroadcastLoop() {
  if (broadcastInterval) {
    clearInterval(broadcastInterval)
    broadcastInterval = null
  }
}

export async function closeSocketServer() {
  stopRealtimeBroadcastLoop()

  if (io) {
    await io.close()
    io = null
  }
}

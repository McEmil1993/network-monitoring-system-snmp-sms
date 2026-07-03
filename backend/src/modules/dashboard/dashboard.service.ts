import type { RowDataPacket } from 'mysql2'

import { pool } from '../../database/pool'

type CountRow = RowDataPacket & {
  total_devices: number
  online_devices: number
  offline_devices: number
  open_alerts: number
  sms_sent: number
}

type TrafficRow = RowDataPacket & {
  recorded_at: Date
  inbound_bps: number | null
  outbound_bps: number | null
}

type UptimeRow = RowDataPacket & {
  device_id: number
  device_name: string
  uptime_seconds: number | null
}

type CpuRow = RowDataPacket & {
  recorded_at: Date
  cpu_usage_percent: number | null
}

type MemoryRow = RowDataPacket & {
  recorded_at: Date
  memory_usage_percent: number | null
}

type DeviceStatusRow = RowDataPacket & {
  id: number
  name: string
  profile: string
  last_status: 'online' | 'offline' | 'unknown'
  last_polled_at: Date | null
  cpu_usage_percent: number | null
  memory_usage_percent: number | null
  traffic_in_bps: number | null
  traffic_out_bps: number | null
}

type AlertRow = RowDataPacket & {
  id: number
  device_name: string
  severity: string
  title: string
  message: string
  status: string
  triggered_at: Date
}

type SmsRow = RowDataPacket & {
  id: number
  recipient: string
  provider: string
  status: string
  sent_at: Date
}

export async function getDashboardSummary() {
  const [[counts]] = await pool.query<CountRow[]>(
    `SELECT
       (SELECT COUNT(*) FROM devices WHERE deleted_at IS NULL) AS total_devices,
       (SELECT COUNT(*) FROM devices WHERE last_status = 'online' AND deleted_at IS NULL) AS online_devices,
       (SELECT COUNT(*) FROM devices WHERE last_status = 'offline' AND deleted_at IS NULL) AS offline_devices,
       (SELECT COUNT(*)
        FROM alerts a
        INNER JOIN devices d ON d.id = a.device_id
       WHERE a.status = 'open' AND a.deleted_at IS NULL AND d.deleted_at IS NULL) AS open_alerts,
       (SELECT COUNT(*) FROM sms_logs WHERE deleted_at IS NULL) AS sms_sent`,
  )

  const [trafficRows] = await pool.query<TrafficRow[]>(
    `SELECT recorded_at,
            ROUND(SUM(COALESCE(traffic_in_bps, 0)), 2) AS inbound_bps,
            ROUND(SUM(COALESCE(traffic_out_bps, 0)), 2) AS outbound_bps
     FROM (
       SELECT dm.recorded_at, dm.traffic_in_bps, dm.traffic_out_bps
       FROM device_metrics dm
       INNER JOIN devices d ON d.id = dm.device_id
       WHERE dm.deleted_at IS NULL
         AND dm.status = 'online'
         AND d.deleted_at IS NULL
         AND dm.recorded_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 7 DAY)
       ORDER BY dm.recorded_at DESC, dm.id DESC
       LIMIT 240
     ) recent_metrics
     GROUP BY recorded_at
     ORDER BY recorded_at ASC`,
  )

  const [uptimeRows] = await pool.query<UptimeRow[]>(
    `SELECT d.id AS device_id, d.name AS device_name, dm.uptime_seconds
     FROM devices d
     LEFT JOIN device_metrics dm
       ON dm.id = (
         SELECT dm2.id
         FROM device_metrics dm2
         WHERE dm2.device_id = d.id AND dm2.status = 'online' AND dm2.deleted_at IS NULL
         ORDER BY dm2.recorded_at DESC, dm2.id DESC
         LIMIT 1
       )
     WHERE d.deleted_at IS NULL
     ORDER BY COALESCE(dm.uptime_seconds, 0) DESC, d.name ASC
     LIMIT 8`,
  )

  const [cpuRows] = await pool.query<CpuRow[]>(
    `SELECT recorded_at,
            ROUND(AVG(cpu_usage_percent), 2) AS cpu_usage_percent
     FROM (
       SELECT dm.recorded_at, dm.cpu_usage_percent
       FROM device_metrics dm
       INNER JOIN devices d ON d.id = dm.device_id
       WHERE dm.deleted_at IS NULL
         AND dm.status = 'online'
         AND dm.cpu_usage_percent IS NOT NULL
         AND d.deleted_at IS NULL
         AND dm.recorded_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 7 DAY)
       ORDER BY dm.recorded_at DESC, dm.id DESC
       LIMIT 240
     ) recent_metrics
     GROUP BY recorded_at
     ORDER BY recorded_at ASC`,
  )

  const [memoryRows] = await pool.query<MemoryRow[]>(
    `SELECT recorded_at,
            ROUND(AVG(memory_usage_percent), 2) AS memory_usage_percent
     FROM (
       SELECT dm.recorded_at, dm.memory_usage_percent
       FROM device_metrics dm
       INNER JOIN devices d ON d.id = dm.device_id
       WHERE dm.deleted_at IS NULL
         AND dm.status = 'online'
         AND dm.memory_usage_percent IS NOT NULL
         AND d.deleted_at IS NULL
         AND dm.recorded_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 7 DAY)
       ORDER BY dm.recorded_at DESC, dm.id DESC
       LIMIT 240
     ) recent_metrics
     GROUP BY recorded_at
     ORDER BY recorded_at ASC`,
  )

  const [deviceRows] = await pool.query<DeviceStatusRow[]>(
    `SELECT d.id, d.name, d.profile, d.last_status, d.last_polled_at,
            dm.cpu_usage_percent, dm.memory_usage_percent, dm.traffic_in_bps, dm.traffic_out_bps
     FROM devices d
     LEFT JOIN device_metrics dm
       ON dm.id = (
         SELECT dm2.id
         FROM device_metrics dm2
         WHERE dm2.device_id = d.id AND dm2.deleted_at IS NULL AND dm2.status = 'online'
         ORDER BY dm2.recorded_at DESC, dm2.id DESC
         LIMIT 1
       )
     WHERE d.deleted_at IS NULL
     ORDER BY d.name ASC`,
  )

  const [alertRows] = await pool.query<AlertRow[]>(
    `SELECT a.id, d.name AS device_name, a.severity, a.title, a.message, a.status, a.triggered_at
     FROM alerts a
     INNER JOIN devices d ON d.id = a.device_id AND d.deleted_at IS NULL
     WHERE a.deleted_at IS NULL
     ORDER BY a.triggered_at DESC, a.id DESC
     LIMIT 6`,
  )

  const [smsRows] = await pool.query<SmsRow[]>(
    `SELECT id, recipient, provider, status, sent_at
     FROM sms_logs
     WHERE deleted_at IS NULL
     ORDER BY sent_at DESC, id DESC
     LIMIT 6`,
  )

  return {
    stats: {
      totalDevices: counts.total_devices,
      onlineDevices: counts.online_devices,
      offlineDevices: counts.offline_devices,
      openAlerts: counts.open_alerts,
      smsSent: counts.sms_sent,
    },
    trafficSeries: trafficRows.map((row) => ({
      timestamp: row.recorded_at.toISOString(),
      inboundBps: Number(row.inbound_bps ?? 0),
      outboundBps: Number(row.outbound_bps ?? 0),
    })),
    uptimeSeries: uptimeRows.map((row) => ({
      deviceId: row.device_id,
      deviceName: row.device_name,
      uptimeSeconds: Number(row.uptime_seconds ?? 0),
    })),
    cpuSeries: cpuRows.map((row) => ({
      timestamp: row.recorded_at.toISOString(),
      cpuUsagePercent: Number(row.cpu_usage_percent ?? 0),
    })),
    memorySeries: memoryRows.map((row) => ({
      timestamp: row.recorded_at.toISOString(),
      memoryUsagePercent: Number(row.memory_usage_percent ?? 0),
    })),
    deviceStatus: deviceRows.map((row) => ({
      id: row.id,
      name: row.name,
      profile: row.profile,
      lastStatus: row.last_status,
      lastPolledAt: row.last_polled_at ? row.last_polled_at.toISOString() : null,
      cpuUsagePercent: row.cpu_usage_percent !== null ? Number(row.cpu_usage_percent) : null,
      memoryUsagePercent: row.memory_usage_percent !== null ? Number(row.memory_usage_percent) : null,
      trafficInBps: Number(row.traffic_in_bps ?? 0),
      trafficOutBps: Number(row.traffic_out_bps ?? 0),
    })),
    recentAlerts: alertRows.map((row) => ({
      id: row.id,
      deviceName: row.device_name,
      severity: row.severity,
      title: row.title,
      message: row.message,
      status: row.status,
      triggeredAt: row.triggered_at.toISOString(),
    })),
    recentSmsLogs: smsRows.map((row) => ({
      id: row.id,
      recipient: row.recipient,
      provider: row.provider,
      status: row.status,
      sentAt: row.sent_at.toISOString(),
    })),
  }
}

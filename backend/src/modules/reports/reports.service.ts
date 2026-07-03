import type { RowDataPacket } from 'mysql2'
import { z } from 'zod'

import { pool } from '../../database/pool'
import { validateInput } from '../../lib/validation'

const reportQuerySchema = z.object({
  type: z.enum(['performance', 'alerts', 'uptime']).default('performance'),
  dateFrom: z.string().date().optional(),
  dateTo: z.string().date().optional(),
  deviceId: z.coerce.number().int().positive().optional(),
})

type ReportQuery = z.infer<typeof reportQuerySchema>

type PerformanceRow = RowDataPacket & {
  device_id: number
  device_name: string
  sample_count: number
  online_samples: number
  avg_cpu_usage_percent: number | null
  avg_memory_usage_percent: number | null
  avg_traffic_in_bps: number | null
  avg_traffic_out_bps: number | null
  max_traffic_in_bps: number | null
  max_traffic_out_bps: number | null
  latest_recorded_at: Date | null
}

type AlertHistoryRow = RowDataPacket & {
  id: number
  device_id: number
  device_name: string
  rule_key: string
  severity: string
  title: string
  status: string
  triggered_at: Date
  acknowledged_at: Date | null
  acknowledged_by_name: string | null
  resolved_at: Date | null
}

type UptimeRow = RowDataPacket & {
  device_id: number
  device_name: string
  sample_count: number
  online_samples: number
  offline_samples: number
  uptime_percent: number | null
  downtime_percent: number | null
  last_status: string
  last_polled_at: Date | null
}

function getDateRange(query: ReportQuery) {
  const now = new Date()
  const defaultFrom = new Date(now)
  defaultFrom.setDate(defaultFrom.getDate() - 7)

  const dateFrom = query.dateFrom ?? defaultFrom.toISOString().slice(0, 10)
  const dateTo = query.dateTo ?? now.toISOString().slice(0, 10)

  return {
    dateFrom,
    dateTo,
    startDateTime: `${dateFrom} 00:00:00`,
    endDateTime: `${dateTo} 23:59:59`,
  }
}

function buildDeviceFilter(query: ReportQuery, alias: string) {
  if (!query.deviceId) {
    return {
      clause: '',
      params: [] as Array<number>,
    }
  }

  return {
    clause: ` AND ${alias}.device_id = ?`,
    params: [query.deviceId],
  }
}

async function getPerformanceReport(query: ReportQuery) {
  const range = getDateRange(query)
  const deviceFilter = buildDeviceFilter(query, 'dm')

  const [rows] = await pool.query<PerformanceRow[]>(
    `SELECT
       d.id AS device_id,
       d.name AS device_name,
       COUNT(dm.id) AS sample_count,
       SUM(CASE WHEN dm.status = 'online' THEN 1 ELSE 0 END) AS online_samples,
       ROUND(AVG(dm.cpu_usage_percent), 2) AS avg_cpu_usage_percent,
       ROUND(AVG(dm.memory_usage_percent), 2) AS avg_memory_usage_percent,
       ROUND(AVG(dm.traffic_in_bps), 2) AS avg_traffic_in_bps,
       ROUND(AVG(dm.traffic_out_bps), 2) AS avg_traffic_out_bps,
       ROUND(MAX(dm.traffic_in_bps), 2) AS max_traffic_in_bps,
       ROUND(MAX(dm.traffic_out_bps), 2) AS max_traffic_out_bps,
       MAX(dm.recorded_at) AS latest_recorded_at
     FROM device_metrics dm
     INNER JOIN devices d ON d.id = dm.device_id AND d.deleted_at IS NULL
     WHERE dm.deleted_at IS NULL
       AND dm.recorded_at BETWEEN ? AND ?
       ${deviceFilter.clause}
     GROUP BY d.id, d.name
     ORDER BY d.name ASC`,
    [range.startDateTime, range.endDateTime, ...deviceFilter.params],
  )

  return {
    type: 'performance' as const,
    range,
    rows: rows.map((row) => ({
      deviceId: row.device_id,
      deviceName: row.device_name,
      sampleCount: Number(row.sample_count),
      onlineSamples: Number(row.online_samples),
      avgCpuUsagePercent: row.avg_cpu_usage_percent !== null ? Number(row.avg_cpu_usage_percent) : null,
      avgMemoryUsagePercent: row.avg_memory_usage_percent !== null ? Number(row.avg_memory_usage_percent) : null,
      avgTrafficInBps: row.avg_traffic_in_bps !== null ? Number(row.avg_traffic_in_bps) : null,
      avgTrafficOutBps: row.avg_traffic_out_bps !== null ? Number(row.avg_traffic_out_bps) : null,
      maxTrafficInBps: row.max_traffic_in_bps !== null ? Number(row.max_traffic_in_bps) : null,
      maxTrafficOutBps: row.max_traffic_out_bps !== null ? Number(row.max_traffic_out_bps) : null,
      latestRecordedAt: row.latest_recorded_at ? row.latest_recorded_at.toISOString() : null,
    })),
  }
}

async function getAlertHistoryReport(query: ReportQuery) {
  const range = getDateRange(query)
  const deviceFilter = buildDeviceFilter(query, 'a')

  const [rows] = await pool.query<AlertHistoryRow[]>(
    `SELECT
       a.id,
       a.device_id,
       d.name AS device_name,
       a.rule_key,
       a.severity,
       a.title,
       a.status,
       a.triggered_at,
       a.acknowledged_at,
       u.full_name AS acknowledged_by_name,
       a.resolved_at
     FROM alerts a
     INNER JOIN devices d ON d.id = a.device_id AND d.deleted_at IS NULL
     LEFT JOIN users u ON u.id = a.acknowledged_by_user_id
     WHERE a.deleted_at IS NULL
       AND a.triggered_at BETWEEN ? AND ?
       ${deviceFilter.clause}
     ORDER BY a.triggered_at DESC, a.id DESC`,
    [range.startDateTime, range.endDateTime, ...deviceFilter.params],
  )

  return {
    type: 'alerts' as const,
    range,
    rows: rows.map((row) => ({
      id: row.id,
      deviceId: row.device_id,
      deviceName: row.device_name,
      ruleKey: row.rule_key,
      severity: row.severity,
      title: row.title,
      status: row.status,
      triggeredAt: row.triggered_at.toISOString(),
      acknowledgedAt: row.acknowledged_at ? row.acknowledged_at.toISOString() : null,
      acknowledgedByName: row.acknowledged_by_name,
      resolvedAt: row.resolved_at ? row.resolved_at.toISOString() : null,
    })),
  }
}

async function getUptimeReport(query: ReportQuery) {
  const range = getDateRange(query)
  const deviceFilter = buildDeviceFilter(query, 'dm')

  const [rows] = await pool.query<UptimeRow[]>(
    `SELECT
       d.id AS device_id,
       d.name AS device_name,
       COUNT(dm.id) AS sample_count,
       SUM(CASE WHEN dm.status = 'online' THEN 1 ELSE 0 END) AS online_samples,
       SUM(CASE WHEN dm.status = 'offline' THEN 1 ELSE 0 END) AS offline_samples,
       ROUND((SUM(CASE WHEN dm.status = 'online' THEN 1 ELSE 0 END) / NULLIF(COUNT(dm.id), 0)) * 100, 2) AS uptime_percent,
       ROUND((SUM(CASE WHEN dm.status = 'offline' THEN 1 ELSE 0 END) / NULLIF(COUNT(dm.id), 0)) * 100, 2) AS downtime_percent,
       d.last_status,
       d.last_polled_at
     FROM device_metrics dm
     INNER JOIN devices d ON d.id = dm.device_id AND d.deleted_at IS NULL
     WHERE dm.deleted_at IS NULL
       AND dm.recorded_at BETWEEN ? AND ?
       ${deviceFilter.clause}
     GROUP BY d.id, d.name, d.last_status, d.last_polled_at
     ORDER BY uptime_percent ASC, d.name ASC`,
    [range.startDateTime, range.endDateTime, ...deviceFilter.params],
  )

  return {
    type: 'uptime' as const,
    range,
    rows: rows.map((row) => ({
      deviceId: row.device_id,
      deviceName: row.device_name,
      sampleCount: Number(row.sample_count),
      onlineSamples: Number(row.online_samples),
      offlineSamples: Number(row.offline_samples),
      uptimePercent: row.uptime_percent !== null ? Number(row.uptime_percent) : null,
      downtimePercent: row.downtime_percent !== null ? Number(row.downtime_percent) : null,
      lastStatus: row.last_status,
      lastPolledAt: row.last_polled_at ? row.last_polled_at.toISOString() : null,
    })),
  }
}

export async function getReport(payload: unknown) {
  const query = validateInput(reportQuerySchema, payload)

  if (query.type === 'alerts') {
    return getAlertHistoryReport(query)
  }

  if (query.type === 'uptime') {
    return getUptimeReport(query)
  }

  return getPerformanceReport(query)
}

import type { ResultSetHeader, RowDataPacket } from 'mysql2'

import { pool } from '../../database/pool'
import { HttpError } from '../../lib/http-error'
import type { AlertListItem, DeviceProfile } from '../../types/domain'

type AlertRow = RowDataPacket & {
  id: number
  device_id: number
  device_name: string
  rule_key: string
  severity: 'info' | 'warning' | 'critical'
  title: string
  message: string
  status: 'open' | 'resolved'
  triggered_at: Date
  resolved_at: Date | null
}

type AlertDetailRow = AlertRow & {
  ip_address: string
  port: number
  profile: DeviceProfile
  snmp_version: '1' | '2c'
  last_status: 'online' | 'offline' | 'unknown'
  last_polled_at: Date | null
  last_error: string | null
  threshold_value: number | null
  cooldown_seconds: number | null
}

type MetricRow = RowDataPacket & {
  status: 'online' | 'offline'
  system_name: string | null
  uptime_seconds: number | null
  traffic_in_bps: number | null
  traffic_out_bps: number | null
  error_message: string | null
  recorded_at: Date
}

function mapAlert(row: AlertRow): AlertListItem {
  return {
    id: row.id,
    deviceId: row.device_id,
    deviceName: row.device_name,
    ruleKey: row.rule_key,
    severity: row.severity,
    title: row.title,
    message: row.message,
    status: row.status,
    triggeredAt: row.triggered_at.toISOString(),
    resolvedAt: row.resolved_at ? row.resolved_at.toISOString() : null,
  }
}

export async function listAlerts(status?: 'open' | 'resolved', limit = 50) {
  const filters: string[] = []
  const params: Array<string | number> = []

  if (status) {
    filters.push('a.status = ?')
    params.push(status)
  }

  filters.push('a.deleted_at IS NULL')
  filters.push('d.deleted_at IS NULL')

  params.push(limit)

  const whereClause = filters.length > 0 ? `WHERE ${filters.join(' AND ')}` : ''

  const [rows] = await pool.query<AlertRow[]>(
    `SELECT a.id, a.device_id, d.name AS device_name, a.rule_key, a.severity, a.title,
            a.message, a.status, a.triggered_at, a.resolved_at
     FROM alerts a
     INNER JOIN devices d ON d.id = a.device_id
     ${whereClause}
     ORDER BY a.triggered_at DESC, a.id DESC
     LIMIT ?`,
    params,
  )

  return rows.map(mapAlert)
}

function buildThreatAssessment(alert: AlertDetailRow, recentMetrics: MetricRow[]) {
  const trafficPeaks = recentMetrics.map((metric) =>
    Math.max(Number(metric.traffic_in_bps ?? 0), Number(metric.traffic_out_bps ?? 0)),
  )
  const maxObservedTraffic = trafficPeaks.length > 0 ? Math.max(...trafficPeaks) : 0
  const configuredThreshold = Number(alert.threshold_value ?? 0)

  if (alert.rule_key === 'high_traffic') {
    const ratio = configuredThreshold > 0 ? maxObservedTraffic / configuredThreshold : 0

    return {
      summary:
        configuredThreshold > 0
          ? `Traffic exceeded the configured threshold of ${configuredThreshold.toFixed(2)} bps, with a recent peak of ${maxObservedTraffic.toFixed(2)} bps.`
          : `Traffic spiked on the monitored interface and triggered the alert rule.`,
      likelyCause: 'High interface utilization was observed on the SNMP counters collected from the device.',
      attackLikelihood:
        ratio >= 5 ? 'elevated' : ratio >= 2 ? 'monitor' : 'low',
      sourceVisibility:
        'SNMP polling only records interface counters. This backend cannot identify source IP, user identity, or attacker origin from SNMP metrics alone.',
      recommendedAction:
        'Use the packet sniffer in test-traffic-network or router/firewall flow logs to confirm which host generated the traffic before resolving the alert.',
    }
  }

  return {
    summary: 'The device stopped responding to SNMP polling and was marked offline by the poller.',
    likelyCause:
      alert.last_error || 'Possible causes include SNMP timeout, container stop, network path failure, or community mismatch.',
    attackLikelihood: 'unknown',
    sourceVisibility:
      'Offline alerts do not contain source traffic attribution. Additional router, firewall, or packet-capture data is required to identify a source.',
    recommendedAction:
      'Verify reachability, SNMP credentials, and host/container availability before marking the alert as resolved.',
  }
}

export async function getAlertDetails(id: number) {
  const [alertRows] = await pool.query<AlertDetailRow[]>(
    `SELECT a.id, a.device_id, d.name AS device_name, a.rule_key, a.severity, a.title,
            a.message, a.status, a.triggered_at, a.resolved_at,
            d.ip_address, d.port, d.profile, d.snmp_version, d.last_status, d.last_polled_at, d.last_error,
            ar.threshold_value, ar.cooldown_seconds
     FROM alerts a
     INNER JOIN devices d ON d.id = a.device_id AND d.deleted_at IS NULL
     LEFT JOIN alert_rules ar ON ar.rule_key = a.rule_key AND ar.deleted_at IS NULL
     WHERE a.id = ? AND a.deleted_at IS NULL
     LIMIT 1`,
    [id],
  )

  const alert = alertRows[0]

  if (!alert) {
    throw new HttpError(404, 'Alert not found')
  }

  const [metricRows] = await pool.query<MetricRow[]>(
    `SELECT status, system_name, uptime_seconds, traffic_in_bps, traffic_out_bps, error_message, recorded_at
     FROM device_metrics
     WHERE device_id = ? AND deleted_at IS NULL
     ORDER BY recorded_at DESC, id DESC
     LIMIT 12`,
    [alert.device_id],
  )

  const latestMetric = metricRows[0] ?? null
  const analysis = buildThreatAssessment(alert, metricRows)

  return {
    alert: mapAlert(alert),
    device: {
      id: alert.device_id,
      name: alert.device_name,
      ipAddress: alert.ip_address,
      port: alert.port,
      profile: alert.profile,
      snmpVersion: alert.snmp_version,
      lastStatus: alert.last_status,
      lastPolledAt: alert.last_polled_at ? alert.last_polled_at.toISOString() : null,
      lastError: alert.last_error,
    },
    rule: {
      key: alert.rule_key,
      thresholdValue: alert.threshold_value !== null ? Number(alert.threshold_value) : null,
      cooldownSeconds: alert.cooldown_seconds,
    },
    latestMetric: latestMetric
      ? {
          status: latestMetric.status,
          systemName: latestMetric.system_name,
          uptimeSeconds: latestMetric.uptime_seconds !== null ? Number(latestMetric.uptime_seconds) : null,
          trafficInBps: latestMetric.traffic_in_bps !== null ? Number(latestMetric.traffic_in_bps) : null,
          trafficOutBps: latestMetric.traffic_out_bps !== null ? Number(latestMetric.traffic_out_bps) : null,
          errorMessage: latestMetric.error_message,
          recordedAt: latestMetric.recorded_at.toISOString(),
        }
      : null,
    recentMetrics: metricRows.map((metric) => ({
      status: metric.status,
      systemName: metric.system_name,
      uptimeSeconds: metric.uptime_seconds !== null ? Number(metric.uptime_seconds) : null,
      trafficInBps: metric.traffic_in_bps !== null ? Number(metric.traffic_in_bps) : null,
      trafficOutBps: metric.traffic_out_bps !== null ? Number(metric.traffic_out_bps) : null,
      errorMessage: metric.error_message,
      recordedAt: metric.recorded_at.toISOString(),
    })),
    analysis,
  }
}

export async function resolveAlert(id: number) {
  const [result] = await pool.execute<ResultSetHeader>(
    `UPDATE alerts
     SET status = 'resolved', resolved_at = UTC_TIMESTAMP()
     WHERE id = ? AND status = 'open' AND deleted_at IS NULL`,
    [id],
  )

  if (result.affectedRows === 0) {
    throw new HttpError(404, 'Open alert not found')
  }

  const [rows] = await pool.query<AlertRow[]>(
    `SELECT a.id, a.device_id, d.name AS device_name, a.rule_key, a.severity, a.title,
            a.message, a.status, a.triggered_at, a.resolved_at
     FROM alerts a
     INNER JOIN devices d ON d.id = a.device_id AND d.deleted_at IS NULL
     WHERE a.id = ? AND a.deleted_at IS NULL
     LIMIT 1`,
    [id],
  )

  return mapAlert(rows[0])
}

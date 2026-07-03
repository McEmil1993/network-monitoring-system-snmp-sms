import type { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise'

import { pool } from '../../database/pool'
import { HttpError } from '../../lib/http-error'
import type { AlertSeverity, MetricQueueItem } from '../../types/domain'
import { sendAlertSmsNotifications } from '../sms/sms.service'

type DeviceRow = RowDataPacket & {
  id: number
  name: string
}

type AlertRuleRow = RowDataPacket & {
  rule_key: 'device_offline' | 'high_cpu' | 'high_memory' | 'high_traffic'
  severity: AlertSeverity
  threshold_value: number | null
  cooldown_seconds: number
}

type ExistingAlertRow = RowDataPacket & {
  id: number
  triggered_at: Date
}

type TriggeredAlert = {
  id: number
  severity: AlertSeverity
  title: string
  message: string
  deviceName: string
}

function toMysqlDateTime(value: string) {
  return new Date(value).toISOString().slice(0, 19).replace('T', ' ')
}

async function resolveOpenAlerts(connection: PoolConnection, deviceId: number, ruleKey: string) {
  await connection.execute<ResultSetHeader>(
    `UPDATE alerts
     SET status = 'resolved', resolved_at = UTC_TIMESTAMP()
     WHERE device_id = ? AND rule_key = ? AND status IN ('open', 'acknowledged') AND deleted_at IS NULL`,
    [deviceId, ruleKey],
  )
}

async function maybeTriggerAlert(
  connection: PoolConnection,
  device: DeviceRow,
  rule: AlertRuleRow,
  title: string,
  message: string,
  triggeredAt: string,
): Promise<TriggeredAlert | null> {
  const [openRows] = await connection.query<ExistingAlertRow[]>(
    `SELECT id, triggered_at
     FROM alerts
     WHERE device_id = ? AND rule_key = ? AND status = 'open' AND deleted_at IS NULL
     LIMIT 1`,
    [device.id, rule.rule_key],
  )

  if (openRows[0]) {
    return null
  }

  const [recentRows] = await connection.query<ExistingAlertRow[]>(
    `SELECT id, triggered_at
     FROM alerts
     WHERE device_id = ? AND rule_key = ? AND deleted_at IS NULL
     ORDER BY triggered_at DESC, id DESC
     LIMIT 1`,
    [device.id, rule.rule_key],
  )

  const latestAlert = recentRows[0]
  if (latestAlert) {
    const elapsedSeconds =
      (new Date(triggeredAt).getTime() - latestAlert.triggered_at.getTime()) / 1000
    if (elapsedSeconds < rule.cooldown_seconds) {
      return null
    }
  }

  const [result] = await connection.execute<ResultSetHeader>(
    `INSERT INTO alerts (device_id, rule_key, severity, title, message, status, triggered_at)
     VALUES (?, ?, ?, ?, ?, 'open', ?)`,
    [device.id, rule.rule_key, rule.severity, title, message, toMysqlDateTime(triggeredAt)],
  )

  return {
    id: result.insertId,
    severity: rule.severity,
    title,
    message,
    deviceName: device.name,
  }
}

async function processSingleMetric(
  connection: PoolConnection,
  input: MetricQueueItem,
  triggeredAlerts: TriggeredAlert[],
) {
  const [deviceRows] = await connection.query<DeviceRow[]>(
    'SELECT id, name FROM devices WHERE id = ? AND deleted_at IS NULL LIMIT 1',
    [input.deviceId],
  )
  const device = deviceRows[0]

  if (!device) {
    throw new HttpError(404, `Device ${input.deviceId} not found`)
  }

  await connection.execute<ResultSetHeader>(
    `INSERT INTO device_metrics
     (device_id, recorded_at, system_name, uptime_seconds, cpu_usage_percent, memory_usage_percent, traffic_in_bps, traffic_out_bps, status, error_message)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.deviceId,
      toMysqlDateTime(input.recordedAt),
      input.systemName,
      input.uptimeSeconds,
      input.cpuUsagePercent,
      input.memoryUsagePercent,
      input.trafficInBps,
      input.trafficOutBps,
      input.status,
      input.errorMessage,
    ],
  )

  await connection.execute<ResultSetHeader>(
    `UPDATE devices
     SET last_status = ?, last_polled_at = ?, last_error = ?
     WHERE id = ? AND deleted_at IS NULL`,
    [input.status, toMysqlDateTime(input.recordedAt), input.errorMessage, input.deviceId],
  )

  const [ruleRows] = await connection.query<AlertRuleRow[]>(
    `SELECT rule_key, severity, threshold_value, cooldown_seconds
     FROM alert_rules
     WHERE is_enabled = 1 AND deleted_at IS NULL AND rule_key IN ('device_offline', 'high_cpu', 'high_memory', 'high_traffic')`,
  )

  const offlineRule = ruleRows.find((rule) => rule.rule_key === 'device_offline')
  const cpuRule = ruleRows.find((rule) => rule.rule_key === 'high_cpu')
  const memoryRule = ruleRows.find((rule) => rule.rule_key === 'high_memory')
  const trafficRule = ruleRows.find((rule) => rule.rule_key === 'high_traffic')

  if (offlineRule) {
    if (input.status === 'offline') {
      const alert = await maybeTriggerAlert(
        connection,
        device,
        offlineRule,
        `${device.name} is offline`,
        input.errorMessage || 'SNMP poll failed or device is unreachable.',
        input.recordedAt,
      )
      if (alert) {
        triggeredAlerts.push(alert)
      }
    } else {
      await resolveOpenAlerts(connection, input.deviceId, offlineRule.rule_key)
    }
  }

  if (cpuRule) {
    const currentCpu = input.cpuUsagePercent ?? 0
    const threshold = cpuRule.threshold_value ?? 0

    if (input.status === 'online' && input.cpuUsagePercent !== null && currentCpu >= threshold) {
      const alert = await maybeTriggerAlert(
        connection,
        device,
        cpuRule,
        `${device.name} CPU threshold exceeded`,
        `CPU usage reached ${currentCpu.toFixed(2)}% and crossed the ${threshold.toFixed(2)}% threshold.`,
        input.recordedAt,
      )
      if (alert) {
        triggeredAlerts.push(alert)
      }
    } else if (input.status === 'online') {
      await resolveOpenAlerts(connection, input.deviceId, cpuRule.rule_key)
    }
  }

  if (memoryRule) {
    const currentMemory = input.memoryUsagePercent ?? 0
    const threshold = memoryRule.threshold_value ?? 0

    if (input.status === 'online' && input.memoryUsagePercent !== null && currentMemory >= threshold) {
      const alert = await maybeTriggerAlert(
        connection,
        device,
        memoryRule,
        `${device.name} memory threshold exceeded`,
        `Memory usage reached ${currentMemory.toFixed(2)}% and crossed the ${threshold.toFixed(2)}% threshold.`,
        input.recordedAt,
      )
      if (alert) {
        triggeredAlerts.push(alert)
      }
    } else if (input.status === 'online') {
      await resolveOpenAlerts(connection, input.deviceId, memoryRule.rule_key)
    }
  }

  if (trafficRule) {
    const currentPeak = Math.max(input.trafficInBps ?? 0, input.trafficOutBps ?? 0)
    const threshold = trafficRule.threshold_value ?? 0

    if (input.status === 'online' && currentPeak >= threshold) {
      const alert = await maybeTriggerAlert(
        connection,
        device,
        trafficRule,
        `${device.name} traffic threshold exceeded`,
        `Traffic peaked at ${currentPeak.toFixed(2)} bps and crossed the ${threshold.toFixed(2)} bps threshold.`,
        input.recordedAt,
      )
      if (alert) {
        triggeredAlerts.push(alert)
      }
    } else if (input.status === 'online') {
      await resolveOpenAlerts(connection, input.deviceId, trafficRule.rule_key)
    }
  }
}

export async function processMetricBatch(items: MetricQueueItem[]) {
  if (items.length === 0) {
    return {
      processed: 0,
      triggeredAlerts: 0,
    }
  }

  const connection = await pool.getConnection()
  const triggeredAlerts: TriggeredAlert[] = []

  try {
    await connection.beginTransaction()

    for (const item of items) {
      await processSingleMetric(connection, item, triggeredAlerts)
    }

    await connection.commit()
  } catch (error) {
    await connection.rollback()
    throw error
  } finally {
    connection.release()
  }

  for (const alert of triggeredAlerts) {
    await sendAlertSmsNotifications({
      alertId: alert.id,
      deviceName: alert.deviceName,
      severity: alert.severity,
      title: alert.title,
      message: alert.message,
    })
  }

  return {
    processed: items.length,
    triggeredAlerts: triggeredAlerts.length,
  }
}

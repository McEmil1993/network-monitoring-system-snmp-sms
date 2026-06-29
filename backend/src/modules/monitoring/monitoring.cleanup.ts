import type { ResultSetHeader } from 'mysql2'

import { env } from '../../config/env'
import { pool } from '../../database/pool'

let cleanupInterval: NodeJS.Timeout | null = null

export async function purgeOldDeviceMetrics() {
  const [result] = await pool.execute<ResultSetHeader>(
    `DELETE FROM device_metrics
     WHERE recorded_at < DATE_SUB(UTC_TIMESTAMP(), INTERVAL ? DAY)`,
    [env.deviceMetricsRetentionDays],
  )

  return result.affectedRows
}

export async function runMetricCleanupCycle() {
  const deletedRows = await purgeOldDeviceMetrics()

  if (deletedRows > 0) {
    console.log(`Metric cleanup removed ${deletedRows} device_metrics rows older than ${env.deviceMetricsRetentionDays} days`)
  }
}

export function startMetricCleanupSchedule() {
  if (cleanupInterval) {
    return
  }

  cleanupInterval = setInterval(() => {
    void runMetricCleanupCycle().catch((error) => {
      console.error('Metric cleanup cycle failed', error)
    })
  }, env.metricCleanupIntervalSeconds * 1000)
}

export function stopMetricCleanupSchedule() {
  if (cleanupInterval) {
    clearInterval(cleanupInterval)
    cleanupInterval = null
  }
}

import { z } from 'zod'

import { validateInput } from '../../lib/validation'
import type { MetricQueueItem } from '../../types/domain'
import { processMetricBatch } from './monitoring.processor'
import { broadcastDashboardSnapshot, broadcastDevicesSnapshot } from '../../realtime/socket'

const metricSchema = z.object({
  deviceId: z.coerce.number().int().positive(),
  recordedAt: z.string().datetime({ offset: true }),
  status: z.enum(['online', 'offline']),
  systemName: z.string().nullable(),
  uptimeSeconds: z.coerce.number().int().nonnegative().nullable(),
  trafficInBps: z.coerce.number().nonnegative().nullable(),
  trafficOutBps: z.coerce.number().nonnegative().nullable(),
  errorMessage: z.string().nullable(),
})

export function validateMetricPayload(payload: unknown): MetricQueueItem {
  return validateInput(metricSchema, payload)
}

export async function recordMetric(payload: unknown) {
  const input = validateMetricPayload(payload)
  const result = await processMetricBatch([input])
  await broadcastDevicesSnapshot(true)
  await broadcastDashboardSnapshot(true)

  return {
    success: true,
    processed: result.processed,
    triggeredAlerts: result.triggeredAlerts,
  }
}

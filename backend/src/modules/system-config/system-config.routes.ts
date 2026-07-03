import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import type { AuthenticatedRequest } from '../../middleware/auth'
import { recordAuditLog } from '../audit/audit.service'
import { getSystemConfig, updateSystemConfig } from './system-config.service'

export const systemConfigRouter = Router()

systemConfigRouter.get(
  '/',
  asyncHandler(async (_request, response) => {
    const config = await getSystemConfig()
    response.json(config)
  }),
)

systemConfigRouter.put(
  '/',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const userId = request.auth?.sub ? Number(request.auth.sub) : null
    const config = await updateSystemConfig(request.body, userId)

    await recordAuditLog({
      userId,
      username: request.auth?.username ?? null,
      category: 'settings',
      action: 'update',
      entityType: 'system_config',
      entityId: 'global',
      description: 'Updated system configuration',
      metadata: {
        pollingIntervalSeconds: config.pollingIntervalSeconds,
        cpuThresholdPercent: config.cpuThresholdPercent,
        memoryThresholdPercent: config.memoryThresholdPercent,
        trafficThresholdBps: config.trafficThresholdBps,
        alertCooldownSeconds: config.alertCooldownSeconds,
        deviceMetricsRetentionDays: config.deviceMetricsRetentionDays,
        smsProvider: config.smsProvider,
      },
      request,
    })

    response.json(config)
  }),
)

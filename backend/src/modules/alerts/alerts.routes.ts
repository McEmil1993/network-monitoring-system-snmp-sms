import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { HttpError } from '../../lib/http-error'
import type { AuthenticatedRequest } from '../../middleware/auth'
import { recordAuditLog } from '../audit/audit.service'
import { acknowledgeAlert, getAlertDetails, listAlerts, resolveAlert } from './alerts.service'

export const alertsRouter = Router()

alertsRouter.get(
  '/',
  asyncHandler(async (request, response) => {
    const rawStatus = request.query.status
    const status =
      rawStatus === 'open' || rawStatus === 'acknowledged' || rawStatus === 'resolved' ? rawStatus : undefined
    const rawLimit = Number(request.query.limit ?? 50)
    const limit = Number.isNaN(rawLimit) ? 50 : Math.min(Math.max(rawLimit, 1), 200)

    const alerts = await listAlerts(status, limit)
    response.json(alerts)
  }),
)

alertsRouter.get(
  '/:id/details',
  asyncHandler(async (request, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid alert id')
    }

    const alert = await getAlertDetails(id)
    response.json(alert)
  }),
)

alertsRouter.patch(
  '/:id/acknowledge',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const id = Number(request.params.id)
    const userId = Number(request.auth?.sub)

    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid alert id')
    }

    if (Number.isNaN(userId)) {
      throw new HttpError(401, 'Authenticated user is required')
    }

    const alert = await acknowledgeAlert(id, userId)
    await recordAuditLog({
      userId,
      username: request.auth?.username ?? null,
      category: 'alert',
      action: 'acknowledge',
      entityType: 'alert',
      entityId: alert.id,
      description: `Acknowledged alert ${alert.title}`,
      metadata: { status: alert.status, deviceName: alert.deviceName },
      request,
    })
    response.json(alert)
  }),
)

alertsRouter.patch(
  '/:id/resolve',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid alert id')
    }

    const alert = await resolveAlert(id)
    await recordAuditLog({
      userId: request.auth?.sub ? Number(request.auth.sub) : null,
      username: request.auth?.username ?? null,
      category: 'alert',
      action: 'resolve',
      entityType: 'alert',
      entityId: alert.id,
      description: `Resolved alert ${alert.title}`,
      metadata: { status: alert.status, deviceName: alert.deviceName },
      request,
    })
    response.json(alert)
  }),
)

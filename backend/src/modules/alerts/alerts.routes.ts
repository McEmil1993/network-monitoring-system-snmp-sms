import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { HttpError } from '../../lib/http-error'
import { getAlertDetails, listAlerts, resolveAlert } from './alerts.service'

export const alertsRouter = Router()

alertsRouter.get(
  '/',
  asyncHandler(async (request, response) => {
    const rawStatus = request.query.status
    const status =
      rawStatus === 'open' || rawStatus === 'resolved' ? rawStatus : undefined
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
  '/:id/resolve',
  asyncHandler(async (request, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid alert id')
    }

    const alert = await resolveAlert(id)
    response.json(alert)
  }),
)

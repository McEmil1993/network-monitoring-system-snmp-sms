import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { recordMetric } from './monitoring.service'

export const monitoringRouter = Router()

monitoringRouter.post(
  '/metrics',
  asyncHandler(async (request, response) => {
    const result = await recordMetric(request.body)
    response.status(201).json(result)
  }),
)

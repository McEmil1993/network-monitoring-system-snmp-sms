import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { listSmsLogs } from './sms.service'

export const smsRouter = Router()

smsRouter.get(
  '/',
  asyncHandler(async (request, response) => {
    const rawLimit = Number(request.query.limit ?? 50)
    const limit = Number.isNaN(rawLimit) ? 50 : Math.min(Math.max(rawLimit, 1), 200)

    const logs = await listSmsLogs(limit)
    response.json(logs)
  }),
)

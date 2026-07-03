import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { getSystemConfig } from './system-config.service'

export const internalSystemConfigRouter = Router()

internalSystemConfigRouter.get(
  '/',
  asyncHandler(async (_request, response) => {
    const config = await getSystemConfig()
    response.json({
      pollingIntervalSeconds: config.pollingIntervalSeconds,
    })
  }),
)

import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { getDashboardSummary } from './dashboard.service'

export const dashboardRouter = Router()

dashboardRouter.get(
  '/summary',
  asyncHandler(async (_request, response) => {
    const summary = await getDashboardSummary()
    response.json(summary)
  }),
)

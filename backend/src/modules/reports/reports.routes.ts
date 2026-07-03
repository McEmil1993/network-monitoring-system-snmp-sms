import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import type { AuthenticatedRequest } from '../../middleware/auth'
import { recordAuditLog } from '../audit/audit.service'
import { getReport } from './reports.service'

export const reportsRouter = Router()

reportsRouter.get(
  '/',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const report = await getReport(request.query)
    await recordAuditLog({
      userId: request.auth?.sub ? Number(request.auth.sub) : null,
      username: request.auth?.username ?? null,
      category: 'report',
      action: 'generate',
      entityType: 'report',
      entityId: report.type,
      description: `Generated ${report.type} report`,
      metadata: {
        dateFrom: report.range.dateFrom,
        dateTo: report.range.dateTo,
        rowCount: report.rows.length,
      },
      request,
    })
    response.json(report)
  }),
)

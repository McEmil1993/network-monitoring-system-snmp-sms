import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import type { AuthenticatedRequest } from '../../middleware/auth'
import { listAuditLogs, recordClientAuditEvent } from './audit.service'

export const auditRouter = Router()

auditRouter.get(
  '/',
  asyncHandler(async (request, response) => {
    const logs = await listAuditLogs(request.query)
    response.json(logs)
  }),
)

auditRouter.post(
  '/events',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const result = await recordClientAuditEvent(request.body, request)
    response.status(201).json(result)
  }),
)

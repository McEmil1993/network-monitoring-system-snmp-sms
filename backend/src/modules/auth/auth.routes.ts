import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { recordAuditLog } from '../audit/audit.service'
import { login } from './auth.service'

export const authRouter = Router()

authRouter.post(
  '/login',
  asyncHandler(async (request, response) => {
    const result = await login(request.body)
    await recordAuditLog({
      userId: result.user.id,
      username: result.user.username,
      category: 'auth',
      action: 'login',
      entityType: 'user',
      entityId: result.user.id,
      description: `${result.user.username} signed in`,
      request,
    })
    response.json(result)
  }),
)

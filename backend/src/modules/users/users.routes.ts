import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { HttpError } from '../../lib/http-error'
import type { AuthenticatedRequest } from '../../middleware/auth'
import { recordAuditLog } from '../audit/audit.service'
import { createUser, listUsers, updateUser } from './users.service'

export const usersRouter = Router()

usersRouter.get(
  '/',
  asyncHandler(async (_request, response) => {
    const users = await listUsers()
    response.json(users)
  }),
)

usersRouter.post(
  '/',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const user = await createUser(request.body)
    await recordAuditLog({
      userId: request.auth?.sub ? Number(request.auth.sub) : null,
      username: request.auth?.username ?? null,
      category: 'user',
      action: 'create',
      entityType: 'user',
      entityId: user.id,
      description: `Created user ${user.username}`,
      metadata: { role: user.role, status: user.status },
      request,
    })
    response.status(201).json(user)
  }),
)

usersRouter.put(
  '/:id',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid user id')
    }

    const user = await updateUser(id, request.body)
    await recordAuditLog({
      userId: request.auth?.sub ? Number(request.auth.sub) : null,
      username: request.auth?.username ?? null,
      category: 'user',
      action: 'update',
      entityType: 'user',
      entityId: user.id,
      description: `Updated user ${user.username}`,
      metadata: { role: user.role, status: user.status },
      request,
    })
    response.json(user)
  }),
)

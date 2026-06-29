import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { HttpError } from '../../lib/http-error'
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
  asyncHandler(async (request, response) => {
    const user = await createUser(request.body)
    response.status(201).json(user)
  }),
)

usersRouter.put(
  '/:id',
  asyncHandler(async (request, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid user id')
    }

    const user = await updateUser(id, request.body)
    response.json(user)
  }),
)

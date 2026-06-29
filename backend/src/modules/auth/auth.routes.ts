import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { login } from './auth.service'

export const authRouter = Router()

authRouter.post(
  '/login',
  asyncHandler(async (request, response) => {
    const user = await login(request.body)
    response.json(user)
  }),
)

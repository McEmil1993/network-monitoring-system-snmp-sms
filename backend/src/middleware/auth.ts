import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

import { env } from '../config/env'
import { HttpError } from '../lib/http-error'
import type { AuthTokenPayload } from '../types/domain'

export type AuthenticatedRequest = Request & {
  auth?: AuthTokenPayload
}

function getBearerToken(request: Request) {
  const header = request.header('authorization') || ''
  const [scheme, token] = header.split(' ')

  if (scheme.toLowerCase() !== 'bearer' || !token) {
    return null
  }

  return token
}

export function requireAuth(request: AuthenticatedRequest, _response: Response, next: NextFunction) {
  const token = getBearerToken(request)

  if (!token) {
    throw new HttpError(401, 'Authentication token is required')
  }

  try {
    request.auth = jwt.verify(token, env.jwtSecret) as AuthTokenPayload
    next()
  } catch {
    throw new HttpError(401, 'Authentication token is invalid or expired')
  }
}

export function requireInternalToken(request: Request, _response: Response, next: NextFunction) {
  const token = request.header('x-internal-api-token')

  if (!token || token !== env.internalApiToken) {
    throw new HttpError(401, 'Internal API token is required')
  }

  next()
}

export function requireAuthOrInternalToken(request: AuthenticatedRequest, response: Response, next: NextFunction) {
  const internalToken = request.header('x-internal-api-token')

  if (internalToken && internalToken === env.internalApiToken) {
    next()
    return
  }

  requireAuth(request, response, next)
}

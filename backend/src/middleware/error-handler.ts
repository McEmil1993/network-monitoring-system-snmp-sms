import type { NextFunction, Request, Response } from 'express'

import { HttpError } from '../lib/http-error'

export function errorHandler(error: unknown, _request: Request, response: Response, _next: NextFunction) {
  if (error instanceof HttpError) {
    response.status(error.statusCode).json({
      message: error.message,
    })
    return
  }

  console.error(error)
  response.status(500).json({
    message: 'Internal server error',
  })
}

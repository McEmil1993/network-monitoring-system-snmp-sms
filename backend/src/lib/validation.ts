import { ZodError, type ZodSchema } from 'zod'

import { HttpError } from './http-error'

export function validateInput<T>(schema: ZodSchema<T>, payload: unknown): T {
  try {
    return schema.parse(payload)
  } catch (error) {
    if (error instanceof ZodError) {
      throw new HttpError(400, error.issues.map((issue) => issue.message).join('; '))
    }

    throw error
  }
}

import bcrypt from 'bcryptjs'
import type { RowDataPacket } from 'mysql2'
import { z } from 'zod'

import { pool } from '../../database/pool'
import { HttpError } from '../../lib/http-error'
import { validateInput } from '../../lib/validation'
import type { AuthUser } from '../../types/domain'

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})

type UserRow = RowDataPacket & {
  id: number
  username: string
  first_name: string
  last_name: string
  password_hash: string
  email: string
  phone_number: string
  role: string
  avatar_color: string
}

export async function login(payload: unknown): Promise<AuthUser> {
  const input = validateInput(loginSchema, payload)

  const [rows] = await pool.query<UserRow[]>(
    `SELECT id, username, first_name, last_name, password_hash, email, phone_number, role, avatar_color
     FROM users
     WHERE username = ? AND deleted_at IS NULL
     LIMIT 1`,
    [input.username],
  )

  const user = rows[0]
  if (!user) {
    throw new HttpError(401, 'Invalid username or password')
  }

  const isPasswordValid = await bcrypt.compare(input.password, user.password_hash)
  if (!isPasswordValid) {
    throw new HttpError(401, 'Invalid username or password')
  }

  return {
    id: user.id,
    username: user.username,
    firstName: user.first_name,
    lastName: user.last_name,
    role: user.role,
    phone: user.phone_number,
    avatarColor: user.avatar_color,
  }
}

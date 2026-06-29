import bcrypt from 'bcryptjs'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'
import { z } from 'zod'

import { pool } from '../../database/pool'
import { HttpError } from '../../lib/http-error'
import { validateInput } from '../../lib/validation'
import type { UserListItem } from '../../types/domain'

const userPayloadSchema = z.object({
  employeeId: z.string().trim().min(1, 'Employee ID is required'),
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  username: z.string().trim().min(1, 'Username is required'),
  email: z.string().trim().email('Valid email is required'),
  department: z.string().trim().min(1, 'Department is required'),
  role: z.string().trim().min(1, 'Role is required'),
  status: z.enum(['active', 'inactive', 'pending', 'locked']),
  location: z.string().trim().min(1, 'Location is required'),
  phone: z.string().trim().min(1, 'Phone is required'),
})

type UserRow = RowDataPacket & {
  id: number
  employee_id: string
  first_name: string
  last_name: string
  username: string
  email: string
  department: string
  role: string
  status: 'active' | 'inactive' | 'pending' | 'locked'
  location: string
  phone_number: string
  avatar_color: string
  last_login: Date | null
  created_at: Date
}

const DEFAULT_NEW_USER_PASSWORD = 'ChangeMe@123'

function mapUser(row: UserRow): UserListItem {
  return {
    id: row.id,
    employeeId: row.employee_id,
    firstName: row.first_name,
    lastName: row.last_name,
    username: row.username,
    email: row.email,
    department: row.department,
    role: row.role,
    status: row.status,
    location: row.location,
    phone: row.phone_number,
    avatarColor: row.avatar_color,
    lastLogin: row.last_login ? row.last_login.toISOString() : null,
    createdAt: row.created_at.toISOString(),
  }
}

async function getUserRow(id: number) {
  const [rows] = await pool.query<UserRow[]>(
    `SELECT id, employee_id, first_name, last_name, username, email, department, role,
            status, location, phone_number, avatar_color, last_login, created_at
     FROM users
     WHERE id = ? AND deleted_at IS NULL
     LIMIT 1`,
    [id],
  )

  return rows[0] ?? null
}

export async function listUsers() {
  const [rows] = await pool.query<UserRow[]>(
    `SELECT id, employee_id, first_name, last_name, username, email, department, role,
            status, location, phone_number, avatar_color, last_login, created_at
     FROM users
     WHERE deleted_at IS NULL
     ORDER BY first_name ASC, last_name ASC`,
  )

  return rows.map(mapUser)
}

export async function createUser(payload: unknown) {
  const input = validateInput(userPayloadSchema, payload)
  const passwordHash = await bcrypt.hash(DEFAULT_NEW_USER_PASSWORD, 10)

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO users
       (employee_id, first_name, last_name, full_name, username, email, password_hash, department, role, status, location, phone_number, avatar_color)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        input.employeeId,
        input.firstName,
        input.lastName,
        `${input.firstName} ${input.lastName}`.trim(),
        input.username,
        input.email,
        passwordHash,
        input.department,
        input.role,
        input.status,
        input.location,
        input.phone,
        '#3481c2',
      ],
    )

    const row = await getUserRow(result.insertId)
    if (!row) {
      throw new HttpError(500, 'User creation failed')
    }

    return mapUser(row)
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ER_DUP_ENTRY') {
      throw new HttpError(409, 'Employee ID, username, or email already exists')
    }

    throw error
  }
}

export async function updateUser(id: number, payload: unknown) {
  const input = validateInput(userPayloadSchema, payload)

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `UPDATE users
       SET employee_id = ?, first_name = ?, last_name = ?, full_name = ?, username = ?, email = ?,
           department = ?, role = ?, status = ?, location = ?, phone_number = ?
       WHERE id = ? AND deleted_at IS NULL`,
      [
        input.employeeId,
        input.firstName,
        input.lastName,
        `${input.firstName} ${input.lastName}`.trim(),
        input.username,
        input.email,
        input.department,
        input.role,
        input.status,
        input.location,
        input.phone,
        id,
      ],
    )

    if (result.affectedRows === 0) {
      throw new HttpError(404, 'User not found')
    }

    const row = await getUserRow(id)
    if (!row) {
      throw new HttpError(404, 'User not found')
    }

    return mapUser(row)
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ER_DUP_ENTRY') {
      throw new HttpError(409, 'Employee ID, username, or email already exists')
    }

    throw error
  }
}

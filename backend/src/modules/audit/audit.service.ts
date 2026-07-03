import type { Request } from 'express'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'
import { z } from 'zod'

import { pool } from '../../database/pool'
import { validateInput } from '../../lib/validation'
import type { AuthenticatedRequest } from '../../middleware/auth'

const auditEventSchema = z.object({
  category: z.string().trim().min(1).max(50),
  action: z.string().trim().min(1).max(100),
  entityType: z.string().trim().max(100).optional().nullable(),
  entityId: z.union([z.string(), z.number()]).optional().nullable(),
  description: z.string().trim().min(1).max(1000),
  metadata: z.record(z.string(), z.unknown()).optional().nullable(),
})

const auditQuerySchema = z.object({
  category: z.string().trim().optional(),
  action: z.string().trim().optional(),
  limit: z.coerce.number().int().min(1).max(300).default(100),
})

type AuditLogInput = {
  userId?: number | null
  username?: string | null
  category: string
  action: string
  entityType?: string | null
  entityId?: string | number | null
  description: string
  metadata?: Record<string, unknown> | null
  request?: Request
}

type AuditRow = RowDataPacket & {
  id: number
  user_id: number | null
  username: string | null
  category: string
  action: string
  entity_type: string | null
  entity_id: string | null
  description: string
  metadata_json: string | null
  ip_address: string | null
  user_agent: string | null
  created_at: Date
}

type DuplicateAuditRow = RowDataPacket & {
  id: number
}

function getIpAddress(request?: Request) {
  if (!request) {
    return null
  }

  const forwardedFor = request.header('x-forwarded-for')?.split(',')[0]?.trim()
  return forwardedFor || request.ip || null
}

function getUserAgent(request?: Request) {
  return request?.header('user-agent') || null
}

export async function recordAuditLog(input: AuditLogInput) {
  const entityId = input.entityId !== undefined && input.entityId !== null ? String(input.entityId) : null
  const metadataJson = input.metadata ? JSON.stringify(input.metadata) : null

  const [duplicateRows] = await pool.query<DuplicateAuditRow[]>(
    `SELECT id
     FROM audit_logs
     WHERE deleted_at IS NULL
       AND user_id <=> ?
       AND username <=> ?
       AND category = ?
       AND action = ?
       AND entity_type <=> ?
       AND entity_id <=> ?
       AND description = ?
       AND metadata_json <=> ?
       AND created_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 3 SECOND)
     LIMIT 1`,
    [
      input.userId ?? null,
      input.username ?? null,
      input.category,
      input.action,
      input.entityType ?? null,
      entityId,
      input.description,
      metadataJson,
    ],
  )

  if (duplicateRows.length > 0) {
    return
  }

  await pool.execute<ResultSetHeader>(
    `INSERT INTO audit_logs
     (user_id, username, category, action, entity_type, entity_id, description, metadata_json, ip_address, user_agent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.userId ?? null,
      input.username ?? null,
      input.category,
      input.action,
      input.entityType ?? null,
      entityId,
      input.description,
      metadataJson,
      getIpAddress(input.request),
      getUserAgent(input.request),
    ],
  )
}

export async function recordClientAuditEvent(payload: unknown, request: AuthenticatedRequest) {
  const input = validateInput(auditEventSchema, payload)

  await recordAuditLog({
    userId: request.auth?.sub ? Number(request.auth.sub) : null,
    username: request.auth?.username ?? null,
    category: input.category,
    action: input.action,
    entityType: input.entityType,
    entityId: input.entityId,
    description: input.description,
    metadata: input.metadata,
    request,
  })

  return { success: true }
}

function mapAuditRow(row: AuditRow) {
  return {
    id: row.id,
    userId: row.user_id,
    username: row.username,
    category: row.category,
    action: row.action,
    entityType: row.entity_type,
    entityId: row.entity_id,
    description: row.description,
    metadata: row.metadata_json ? JSON.parse(row.metadata_json) : null,
    ipAddress: row.ip_address,
    userAgent: row.user_agent,
    createdAt: row.created_at.toISOString(),
  }
}

export async function listAuditLogs(payload: unknown) {
  const query = validateInput(auditQuerySchema, payload)
  const filters = ['deleted_at IS NULL']
  const params: Array<string | number> = []

  if (query.category) {
    filters.push('category = ?')
    params.push(query.category)
  }

  if (query.action) {
    filters.push('action = ?')
    params.push(query.action)
  }

  params.push(query.limit)

  const [rows] = await pool.query<AuditRow[]>(
    `SELECT id, user_id, username, category, action, entity_type, entity_id,
            description, metadata_json, ip_address, user_agent, created_at
     FROM audit_logs
     WHERE ${filters.join(' AND ')}
     ORDER BY created_at DESC, id DESC
     LIMIT ?`,
    params,
  )

  return rows.map(mapAuditRow)
}

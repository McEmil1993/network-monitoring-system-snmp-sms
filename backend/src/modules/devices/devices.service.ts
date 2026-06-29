import type { ResultSetHeader, RowDataPacket } from 'mysql2'
import { z } from 'zod'

import { pool } from '../../database/pool'
import { HttpError } from '../../lib/http-error'
import { validateInput } from '../../lib/validation'
import { DEVICE_PROFILES, DEVICE_TYPES } from '../../types/domain'
import type { DeviceListItem, DeviceProfile, DeviceType } from '../../types/domain'

const devicePayloadSchema = z.object({
  name: z.string().trim().min(1, 'Device name is required'),
  ipAddress: z.string().trim().min(1, 'IP address is required'),
  port: z.coerce.number().int().min(1).max(65535),
  snmpVersion: z.enum(['1', '2c']),
  community: z.string().trim().min(1, 'Community is required'),
  profile: z.enum(DEVICE_PROFILES),
  deviceType: z.enum(DEVICE_TYPES),
  vendor: z.string().trim().max(100).optional().transform((value) => value ?? ''),
  preferredInterface: z.string().trim().max(150).optional().transform((value) => value ?? ''),
  isActive: z.boolean(),
})

type DeviceRow = RowDataPacket & {
  id: number
  name: string
  ip_address: string
  port: number
  snmp_version: string
  community: string
  profile: DeviceProfile
  device_type: DeviceType
  vendor: string | null
  preferred_interface: string | null
  is_active: number
  last_status: 'online' | 'offline' | 'unknown'
  last_polled_at: Date | null
  last_error: string | null
  system_name: string | null
  uptime_seconds: number | null
  traffic_in_bps: number | null
  traffic_out_bps: number | null
  recorded_at: Date | null
}

function mapDevice(row: DeviceRow): DeviceListItem {
  return {
    id: row.id,
    name: row.name,
    ipAddress: row.ip_address,
    port: row.port,
    snmpVersion: row.snmp_version,
    community: row.community,
    profile: row.profile,
    deviceType: row.device_type,
    vendor: row.vendor,
    preferredInterface: row.preferred_interface,
    isActive: row.is_active === 1,
    lastStatus: row.last_status,
    lastPolledAt: row.last_polled_at ? row.last_polled_at.toISOString() : null,
    lastError: row.last_error,
    systemName: row.system_name,
    uptimeSeconds: row.uptime_seconds,
    trafficInBps: row.traffic_in_bps,
    trafficOutBps: row.traffic_out_bps,
    recordedAt: row.recorded_at ? row.recorded_at.toISOString() : null,
  }
}

async function getDeviceRow(id: number) {
  const [rows] = await pool.query<DeviceRow[]>(
    `SELECT d.id, d.name, d.ip_address, d.port, d.snmp_version, d.community, d.profile, d.device_type, d.vendor, d.preferred_interface,
            d.is_active, d.last_status, d.last_polled_at, d.last_error,
            dm.system_name, dm.uptime_seconds, dm.traffic_in_bps, dm.traffic_out_bps, dm.recorded_at
     FROM devices d
     LEFT JOIN device_metrics dm
       ON dm.id = (
         SELECT dm2.id
         FROM device_metrics dm2
         WHERE dm2.device_id = d.id AND dm2.deleted_at IS NULL AND dm2.status = 'online'
         ORDER BY dm2.recorded_at DESC, dm2.id DESC
         LIMIT 1
       )
     WHERE d.id = ? AND d.deleted_at IS NULL
     LIMIT 1`,
    [id],
  )

  return rows[0] ?? null
}

export async function listDevices(activeOnly?: boolean) {
  const filters = ['d.deleted_at IS NULL']
  const params: Array<number> = []

  if (activeOnly !== undefined) {
    filters.push('d.is_active = ?')
    params.push(activeOnly ? 1 : 0)
  }

  const whereClause = `WHERE ${filters.join(' AND ')}`
  const [rows] = await pool.query<DeviceRow[]>(
    `SELECT d.id, d.name, d.ip_address, d.port, d.snmp_version, d.community, d.profile, d.device_type, d.vendor, d.preferred_interface,
            d.is_active, d.last_status, d.last_polled_at, d.last_error,
            dm.system_name, dm.uptime_seconds, dm.traffic_in_bps, dm.traffic_out_bps, dm.recorded_at
     FROM devices d
     LEFT JOIN device_metrics dm
       ON dm.id = (
         SELECT dm2.id
         FROM device_metrics dm2
         WHERE dm2.device_id = d.id AND dm2.deleted_at IS NULL AND dm2.status = 'online'
         ORDER BY dm2.recorded_at DESC, dm2.id DESC
         LIMIT 1
       )
     ${whereClause}
     ORDER BY d.name ASC`,
    params,
  )

  return rows.map(mapDevice)
}

export async function createDevice(payload: unknown) {
  const input = validateInput(devicePayloadSchema, payload)

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO devices (name, ip_address, port, snmp_version, community, profile, device_type, vendor, preferred_interface, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        input.name,
        input.ipAddress,
        input.port,
        input.snmpVersion,
        input.community,
        input.profile,
        input.deviceType,
        input.vendor || null,
        input.preferredInterface || null,
        input.isActive ? 1 : 0,
      ],
    )

    const row = await getDeviceRow(result.insertId)
    if (!row) {
      throw new HttpError(500, 'Device creation failed')
    }

    return mapDevice(row)
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ER_DUP_ENTRY') {
      throw new HttpError(409, 'Device endpoint already exists')
    }

    throw error
  }
}

export async function updateDevice(id: number, payload: unknown) {
  const input = validateInput(devicePayloadSchema, payload)

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `UPDATE devices
       SET name = ?, ip_address = ?, port = ?, snmp_version = ?, community = ?, profile = ?, device_type = ?, vendor = ?, preferred_interface = ?, is_active = ?
       WHERE id = ? AND deleted_at IS NULL`,
      [
        input.name,
        input.ipAddress,
        input.port,
        input.snmpVersion,
        input.community,
        input.profile,
        input.deviceType,
        input.vendor || null,
        input.preferredInterface || null,
        input.isActive ? 1 : 0,
        id,
      ],
    )

    if (result.affectedRows === 0) {
      throw new HttpError(404, 'Device not found')
    }

    const row = await getDeviceRow(id)
    if (!row) {
      throw new HttpError(404, 'Device not found')
    }

    return mapDevice(row)
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ER_DUP_ENTRY') {
      throw new HttpError(409, 'Device endpoint already exists')
    }

    throw error
  }
}

export async function deleteDevice(id: number) {
  const [result] = await pool.execute<ResultSetHeader>(
    `UPDATE devices
     SET deleted_at = UTC_TIMESTAMP(), is_active = 0
     WHERE id = ? AND deleted_at IS NULL`,
    [id],
  )

  if (result.affectedRows === 0) {
    throw new HttpError(404, 'Device not found')
  }
}

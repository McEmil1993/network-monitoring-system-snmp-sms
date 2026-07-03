import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { HttpError } from '../../lib/http-error'
import type { AuthenticatedRequest } from '../../middleware/auth'
import { recordAuditLog } from '../audit/audit.service'
import { createDevice, deleteDevice, listDevices, testSnmpConnectivity, updateDevice } from './devices.service'
import { broadcastDevicesSnapshot } from '../../realtime/socket'

export const devicesRouter = Router()

devicesRouter.get(
  '/',
  asyncHandler(async (request, response) => {
    const activeQuery = request.query.active
    const activeOnly =
      activeQuery === undefined
        ? undefined
        : String(activeQuery).toLowerCase() === 'true'

    const devices = await listDevices(activeOnly)
    response.json(devices)
  }),
)

devicesRouter.post(
  '/test-snmp',
  asyncHandler(async (request, response) => {
    const result = await testSnmpConnectivity(request.body)
    response.json(result)
  }),
)

devicesRouter.post(
  '/',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const device = await createDevice(request.body)
    await recordAuditLog({
      userId: request.auth?.sub ? Number(request.auth.sub) : null,
      username: request.auth?.username ?? null,
      category: 'device',
      action: 'create',
      entityType: 'device',
      entityId: device.id,
      description: `Created device ${device.name}`,
      metadata: { ipAddress: device.ipAddress, port: device.port },
      request,
    })
    await broadcastDevicesSnapshot(true)
    response.status(201).json(device)
  }),
)

devicesRouter.put(
  '/:id',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid device id')
    }

    const device = await updateDevice(id, request.body)
    await recordAuditLog({
      userId: request.auth?.sub ? Number(request.auth.sub) : null,
      username: request.auth?.username ?? null,
      category: 'device',
      action: 'update',
      entityType: 'device',
      entityId: device.id,
      description: `Updated device ${device.name}`,
      metadata: { ipAddress: device.ipAddress, port: device.port, isActive: device.isActive },
      request,
    })
    await broadcastDevicesSnapshot(true)
    response.json(device)
  }),
)

devicesRouter.delete(
  '/:id',
  asyncHandler(async (request: AuthenticatedRequest, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid device id')
    }

    await deleteDevice(id)
    await recordAuditLog({
      userId: request.auth?.sub ? Number(request.auth.sub) : null,
      username: request.auth?.username ?? null,
      category: 'device',
      action: 'delete',
      entityType: 'device',
      entityId: id,
      description: `Deleted device ${id}`,
      request,
    })
    await broadcastDevicesSnapshot(true)
    response.status(204).send()
  }),
)

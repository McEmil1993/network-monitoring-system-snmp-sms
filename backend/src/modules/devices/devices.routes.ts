import { Router } from 'express'

import { asyncHandler } from '../../lib/async-handler'
import { HttpError } from '../../lib/http-error'
import { createDevice, deleteDevice, listDevices, updateDevice } from './devices.service'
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
  '/',
  asyncHandler(async (request, response) => {
    const device = await createDevice(request.body)
    await broadcastDevicesSnapshot(true)
    response.status(201).json(device)
  }),
)

devicesRouter.put(
  '/:id',
  asyncHandler(async (request, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid device id')
    }

    const device = await updateDevice(id, request.body)
    await broadcastDevicesSnapshot(true)
    response.json(device)
  }),
)

devicesRouter.delete(
  '/:id',
  asyncHandler(async (request, response) => {
    const id = Number(request.params.id)
    if (Number.isNaN(id)) {
      throw new HttpError(400, 'Invalid device id')
    }

    await deleteDevice(id)
    await broadcastDevicesSnapshot(true)
    response.status(204).send()
  }),
)

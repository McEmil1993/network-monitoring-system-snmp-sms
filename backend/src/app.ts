import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'

import { env } from './config/env'
import { alertsRouter } from './modules/alerts/alerts.routes'
import { authRouter } from './modules/auth/auth.routes'
import { dashboardRouter } from './modules/dashboard/dashboard.routes'
import { devicesRouter } from './modules/devices/devices.routes'
import { monitoringRouter } from './modules/monitoring/monitoring.routes'
import { smsRouter } from './modules/sms/sms.routes'
import { usersRouter } from './modules/users/users.routes'
import { errorHandler } from './middleware/error-handler'
import { notFoundHandler } from './middleware/not-found'

export function createApp() {
  const app = express()

  app.use(
    cors({
      origin: env.corsOrigin,
      credentials: true,
    }),
  )
  app.use(helmet())
  app.use(morgan('combined'))
  app.use(express.json({ limit: '1mb' }))

  app.get('/api/health', (_request, response) => {
    response.json({
      status: 'ok',
      service: 'network-monitoring-backend',
      timestamp: new Date().toISOString(),
    })
  })

  app.use('/api/auth', authRouter)
  app.use('/api/dashboard', dashboardRouter)
  app.use('/api/users', usersRouter)
  app.use('/api/devices', devicesRouter)
  app.use('/api/alerts', alertsRouter)
  app.use('/api/sms-logs', smsRouter)
  app.use('/api/internal', monitoringRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}

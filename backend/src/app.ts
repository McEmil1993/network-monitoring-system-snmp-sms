import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'

import { env } from './config/env'
import { alertsRouter } from './modules/alerts/alerts.routes'
import { auditRouter } from './modules/audit/audit.routes'
import { authRouter } from './modules/auth/auth.routes'
import { dashboardRouter } from './modules/dashboard/dashboard.routes'
import { devicesRouter } from './modules/devices/devices.routes'
import { monitoringRouter } from './modules/monitoring/monitoring.routes'
import { reportsRouter } from './modules/reports/reports.routes'
import { smsRouter } from './modules/sms/sms.routes'
import { internalSystemConfigRouter } from './modules/system-config/system-config.internal.routes'
import { systemConfigRouter } from './modules/system-config/system-config.routes'
import { usersRouter } from './modules/users/users.routes'
import { requireAuth, requireAuthOrInternalToken, requireInternalToken } from './middleware/auth'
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
  app.use('/api/dashboard', requireAuth, dashboardRouter)
  app.use('/api/users', requireAuth, usersRouter)
  app.use('/api/devices', requireAuthOrInternalToken, devicesRouter)
  app.use('/api/alerts', requireAuth, alertsRouter)
  app.use('/api/audit-logs', requireAuth, auditRouter)
  app.use('/api/reports', requireAuth, reportsRouter)
  app.use('/api/sms-logs', requireAuth, smsRouter)
  app.use('/api/system-config', requireAuth, systemConfigRouter)
  app.use('/api/internal/system-config', requireInternalToken, internalSystemConfigRouter)
  app.use('/api/internal', requireInternalToken, monitoringRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}

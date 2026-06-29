import { createServer } from 'http'

import { createApp } from './app'
import { env } from './config/env'
import { ensureSchema } from './database/ensure-schema'
import { closePool, waitForDatabase } from './database/pool'
import { runMetricCleanupCycle, startMetricCleanupSchedule, stopMetricCleanupSchedule } from './modules/monitoring/monitoring.cleanup'
import { closeSocketServer, initializeSocketServer, startRealtimeBroadcastLoop } from './realtime/socket'

async function bootstrap() {
  await waitForDatabase()
  await ensureSchema()
  await runMetricCleanupCycle()

  const app = createApp()
  const httpServer = createServer(app)
  initializeSocketServer(httpServer)
  startRealtimeBroadcastLoop()
  startMetricCleanupSchedule()

  const server = httpServer.listen(env.port, () => {
    console.log(`Backend listening on port ${env.port}`)
  })

  async function shutdown(signal: string) {
    console.log(`Received ${signal}; shutting down gracefully`)

    server.close(async () => {
      stopMetricCleanupSchedule()
      await closeSocketServer()
      await closePool()
      process.exit(0)
    })
  }

  process.on('SIGINT', () => {
    void shutdown('SIGINT')
  })

  process.on('SIGTERM', () => {
    void shutdown('SIGTERM')
  })
}

void bootstrap().catch(async (error: unknown) => {
  console.error('Unable to start backend', error)
  stopMetricCleanupSchedule()
  await closeSocketServer()
  await closePool()
  process.exit(1)
})

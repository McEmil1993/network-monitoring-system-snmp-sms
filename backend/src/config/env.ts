import dotenv from 'dotenv'
import { z } from 'zod'

dotenv.config({ quiet: true })

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(8091),
  DB_HOST: z.string().min(1).default('127.0.0.1'),
  DB_PORT: z.coerce.number().int().positive().default(3306),
  DB_NAME: z.string().min(1).default('network_monitoring'),
  DB_USER: z.string().min(1).default('snmp_user'),
  DB_PASSWORD: z.string().min(1).default('snmp_password'),
  METRIC_CLEANUP_INTERVAL_SECONDS: z.coerce.number().int().positive().default(300),
  DEVICE_METRICS_RETENTION_DAYS: z.coerce.number().int().positive().default(7),
  SOCKET_BROADCAST_INTERVAL_MS: z.coerce.number().int().positive().default(3000),
  CORS_ORIGIN: z.string().min(1).default('http://localhost:5180'),
  SMS_PROVIDER: z.enum(['mock', 'android']).default('mock'),
  SMS_API_URL: z.string().url().default('http://127.0.0.1:8090/api/messages'),
  SMS_RECIPIENTS: z.string().default(''),
  SMS_ANDROID_AUTH_TOKEN: z.string().optional(),
  SMS_ANDROID_DEVICE_ID: z.string().optional(),
  SMS_ANDROID_SIM_SLOT: z.string().optional(),
})

const parsed = schema.parse(process.env)

export const env = {
  nodeEnv: parsed.NODE_ENV,
  port: parsed.PORT,
  dbHost: parsed.DB_HOST,
  dbPort: parsed.DB_PORT,
  dbName: parsed.DB_NAME,
  dbUser: parsed.DB_USER,
  dbPassword: parsed.DB_PASSWORD,
  metricCleanupIntervalSeconds: parsed.METRIC_CLEANUP_INTERVAL_SECONDS,
  deviceMetricsRetentionDays: parsed.DEVICE_METRICS_RETENTION_DAYS,
  socketBroadcastIntervalMs: parsed.SOCKET_BROADCAST_INTERVAL_MS,
  corsOrigin: parsed.CORS_ORIGIN,
  smsProvider: parsed.SMS_PROVIDER,
  smsApiUrl: parsed.SMS_API_URL,
  smsRecipients: parsed.SMS_RECIPIENTS.split(',')
    .map((entry) => entry.trim())
    .filter(Boolean),
  smsAndroidAuthToken: parsed.SMS_ANDROID_AUTH_TOKEN ?? '',
  smsAndroidDeviceId: parsed.SMS_ANDROID_DEVICE_ID ?? '',
  smsAndroidSimSlot: parsed.SMS_ANDROID_SIM_SLOT ?? '',
}

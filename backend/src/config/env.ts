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
  JWT_SECRET: z.string().min(32).default('dev-only-change-this-jwt-secret-32-chars'),
  JWT_EXPIRES_IN: z.string().min(1).default('8h'),
  INTERNAL_API_TOKEN: z.string().min(32).default('dev-only-change-this-internal-token'),
  SMS_PROVIDER: z.enum(['mock', 'iprogsms']).default('mock'),
  SMS_API_URL: z.string().url().default('http://127.0.0.1:8090/api/messages'),
  SMS_RECIPIENTS: z.string().default(''),
  SMS_IPROGSMS_API_TOKEN: z.string().optional(),
  SMS_IPROGSMS_PROVIDER: z.coerce.number().int().min(0).max(2).optional(),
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
  jwtSecret: parsed.JWT_SECRET,
  jwtExpiresIn: parsed.JWT_EXPIRES_IN,
  internalApiToken: parsed.INTERNAL_API_TOKEN,
  smsProvider: parsed.SMS_PROVIDER,
  smsApiUrl: parsed.SMS_API_URL,
  smsRecipients: parsed.SMS_RECIPIENTS.split(',')
    .map((entry) => entry.trim())
    .filter(Boolean),
  smsIprogsmsApiToken: parsed.SMS_IPROGSMS_API_TOKEN ?? '',
  smsIprogsmsProvider: parsed.SMS_IPROGSMS_PROVIDER ?? 0,
}

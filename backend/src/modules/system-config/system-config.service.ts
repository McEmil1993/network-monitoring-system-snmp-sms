import type { RowDataPacket } from 'mysql2'
import { z } from 'zod'

import { env } from '../../config/env'
import { pool } from '../../database/pool'
import { validateInput } from '../../lib/validation'

const systemConfigSchema = z.object({
  pollingIntervalSeconds: z.coerce.number().int().min(5).max(3600),
  cpuThresholdPercent: z.coerce.number().min(1).max(100),
  memoryThresholdPercent: z.coerce.number().min(1).max(100),
  trafficThresholdBps: z.coerce.number().min(1),
  alertCooldownSeconds: z.coerce.number().int().min(1).max(86400),
  deviceMetricsRetentionDays: z.coerce.number().int().min(1).max(365),
  smsProvider: z.enum(['mock', 'iprogsms']),
  smsApiUrl: z.string().url(),
  smsRecipients: z.string(),
  smsIprogsmsApiToken: z.string().optional().default(''),
  smsIprogsmsProvider: z.coerce.number().int().min(0).max(2).default(0),
})

type SystemConfig = z.infer<typeof systemConfigSchema>

type SettingRow = RowDataPacket & {
  setting_key: string
  setting_value: string
}

const SETTING_KEY_MAP = {
  pollingIntervalSeconds: 'polling_interval_seconds',
  cpuThresholdPercent: 'cpu_threshold_percent',
  memoryThresholdPercent: 'memory_threshold_percent',
  trafficThresholdBps: 'traffic_threshold_bps',
  alertCooldownSeconds: 'alert_cooldown_seconds',
  deviceMetricsRetentionDays: 'device_metrics_retention_days',
  smsProvider: 'sms_provider',
  smsApiUrl: 'sms_api_url',
  smsRecipients: 'sms_recipients',
  smsIprogsmsApiToken: 'sms_iprogsms_api_token',
  smsIprogsmsProvider: 'sms_iprogsms_provider',
} as const

const DEFAULT_CONFIG: SystemConfig = {
  pollingIntervalSeconds: 5,
  cpuThresholdPercent: 85,
  memoryThresholdPercent: 85,
  trafficThresholdBps: 1000000,
  alertCooldownSeconds: 300,
  deviceMetricsRetentionDays: env.deviceMetricsRetentionDays,
  smsProvider: env.smsProvider,
  smsApiUrl: env.smsApiUrl,
  smsRecipients: env.smsRecipients.join(','),
  smsIprogsmsApiToken: env.smsIprogsmsApiToken,
  smsIprogsmsProvider: env.smsIprogsmsProvider,
}

function coerceConfig(rows: SettingRow[]): SystemConfig {
  const rawConfig: Record<string, unknown> = { ...DEFAULT_CONFIG }

  for (const [propertyName, settingKey] of Object.entries(SETTING_KEY_MAP)) {
    const row = rows.find((entry) => entry.setting_key === settingKey)
    if (row) {
      rawConfig[propertyName] = row.setting_value
    }
  }

  return systemConfigSchema.parse(rawConfig)
}

async function syncAlertRules(config: SystemConfig, userId?: number | null) {
  const rules = [
    ['high_cpu', config.cpuThresholdPercent],
    ['high_memory', config.memoryThresholdPercent],
    ['high_traffic', config.trafficThresholdBps],
    ['device_offline', null],
  ] as const

  for (const [ruleKey, threshold] of rules) {
    await pool.execute(
      `UPDATE alert_rules
       SET threshold_value = ?, cooldown_seconds = ?, updated_at = CURRENT_TIMESTAMP
       WHERE rule_key = ? AND deleted_at IS NULL`,
      [threshold, config.alertCooldownSeconds, ruleKey],
    )
  }

  if (userId) {
    await pool.execute(
      `UPDATE system_settings
       SET updated_by_user_id = ?
       WHERE setting_key IN ('cpu_threshold_percent', 'memory_threshold_percent', 'traffic_threshold_bps', 'alert_cooldown_seconds')`,
      [userId],
    )
  }
}

export async function getSystemConfig() {
  const [rows] = await pool.query<SettingRow[]>(
    `SELECT setting_key, setting_value
     FROM system_settings
     WHERE deleted_at IS NULL`,
  )

  return coerceConfig(rows)
}

export async function updateSystemConfig(payload: unknown, userId?: number | null) {
  const config = validateInput(systemConfigSchema, payload)

  for (const [propertyName, settingKey] of Object.entries(SETTING_KEY_MAP)) {
    const value = config[propertyName as keyof SystemConfig]
    await pool.execute(
      `UPDATE system_settings
       SET setting_value = ?, updated_by_user_id = ?
       WHERE setting_key = ? AND deleted_at IS NULL`,
      [String(value ?? ''), userId ?? null, settingKey],
    )
  }

  await syncAlertRules(config, userId)

  return getSystemConfig()
}

export function getSmsRecipientsFromConfig(config: SystemConfig) {
  return config.smsRecipients
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
}

export type { SystemConfig }

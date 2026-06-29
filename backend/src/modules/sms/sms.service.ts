import axios from 'axios'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'

import { env } from '../../config/env'
import { pool } from '../../database/pool'
import type { AlertSeverity, SmsLogItem } from '../../types/domain'

type RecipientRow = RowDataPacket & {
  phone_number: string
}

type SmsRow = RowDataPacket & {
  id: number
  alert_id: number | null
  recipient: string
  provider: string
  message: string
  status: string
  response_body: string | null
  sent_at: Date
}

type SmsAlertPayload = {
  alertId: number
  deviceName: string
  severity: AlertSeverity
  title: string
  message: string
}

function mapSmsRow(row: SmsRow): SmsLogItem {
  return {
    id: row.id,
    alertId: row.alert_id,
    recipient: row.recipient,
    provider: row.provider,
    message: row.message,
    status: row.status,
    responseBody: row.response_body,
    sentAt: row.sent_at.toISOString(),
  }
}

async function getRecipients() {
  const [rows] = await pool.query<RecipientRow[]>('SELECT phone_number FROM users WHERE deleted_at IS NULL')
  const merged = new Set<string>([...env.smsRecipients, ...rows.map((row) => row.phone_number)])

  return [...merged].filter(Boolean)
}

async function persistSmsLog({
  alertId,
  recipient,
  message,
  status,
  responseBody,
}: {
  alertId: number
  recipient: string
  message: string
  status: string
  responseBody: string | null
}) {
  await pool.execute<ResultSetHeader>(
    `INSERT INTO sms_logs (alert_id, recipient, provider, message, status, response_body, sent_at)
     VALUES (?, ?, ?, ?, ?, ?, UTC_TIMESTAMP())`,
    [alertId, recipient, env.smsProvider, message, status, responseBody],
  )
}

async function sendSingleSms(alertId: number, recipient: string, message: string) {
  const headers =
    env.smsProvider === 'android' && env.smsAndroidAuthToken
      ? { Authorization: `Bearer ${env.smsAndroidAuthToken}` }
      : undefined

  const payload =
    env.smsProvider === 'android'
      ? {
          to: recipient,
          message,
          device: env.smsAndroidDeviceId || undefined,
          sim: env.smsAndroidSimSlot || undefined,
        }
      : {
          phoneNumber: recipient,
          message,
        }

  try {
    const response = await axios.post(env.smsApiUrl, payload, {
      headers,
      timeout: 10000,
    })

    await persistSmsLog({
      alertId,
      recipient,
      message,
      status: response.status >= 200 && response.status < 300 ? 'sent' : 'accepted',
      responseBody: JSON.stringify(response.data),
    })
  } catch (error) {
    const messageText =
      axios.isAxiosError(error) && error.response
        ? JSON.stringify(error.response.data)
        : error instanceof Error
          ? error.message
          : 'SMS request failed'

    await persistSmsLog({
      alertId,
      recipient,
      message,
      status: 'failed',
      responseBody: messageText,
    })
  }
}

export async function sendAlertSmsNotifications(payload: SmsAlertPayload) {
  const recipients = await getRecipients()
  if (recipients.length === 0) {
    return
  }

  const smsMessage = `[${payload.severity.toUpperCase()}] ${payload.title} | Device: ${payload.deviceName} | ${payload.message}`

  await Promise.all(recipients.map((recipient) => sendSingleSms(payload.alertId, recipient, smsMessage)))
}

export async function listSmsLogs(limit = 50) {
  const [rows] = await pool.query<SmsRow[]>(
    `SELECT id, alert_id, recipient, provider, message, status, response_body, sent_at
     FROM sms_logs
     WHERE deleted_at IS NULL
     ORDER BY sent_at DESC, id DESC
     LIMIT ?`,
    [limit],
  )

  return rows.map(mapSmsRow)
}

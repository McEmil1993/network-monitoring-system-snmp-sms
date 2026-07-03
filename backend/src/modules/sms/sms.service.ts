import axios from 'axios'
import type { ResultSetHeader, RowDataPacket } from 'mysql2'

import { pool } from '../../database/pool'
import type { AlertSeverity, SmsLogItem } from '../../types/domain'
import { getSmsRecipientsFromConfig, getSystemConfig, type SystemConfig } from '../system-config/system-config.service'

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

async function getRecipients(config: SystemConfig) {
  const [rows] = await pool.query<RecipientRow[]>('SELECT phone_number FROM users WHERE deleted_at IS NULL')
  const merged = new Set<string>([...getSmsRecipientsFromConfig(config), ...rows.map((row) => row.phone_number)])

  return [...merged].filter(Boolean)
}

async function persistSmsLog({
  alertId,
  recipient,
  provider,
  message,
  status,
  responseBody,
}: {
  alertId: number
  recipient: string
  provider: string
  message: string
  status: string
  responseBody: string | null
}) {
  await pool.execute<ResultSetHeader>(
    `INSERT INTO sms_logs (alert_id, recipient, provider, message, status, response_body, sent_at)
     VALUES (?, ?, ?, ?, ?, ?, UTC_TIMESTAMP())`,
    [alertId, recipient, provider, message, status, responseBody],
  )
}

async function sendSingleSms(alertId: number, recipient: string, message: string, config: SystemConfig) {
  if (config.smsProvider === 'iprogsms') {
    await sendIprogsms(alertId, recipient, message, config)
    return
  }

  const payload = {
    phoneNumber: recipient,
    message,
  }

  try {
    const response = await axios.post(config.smsApiUrl, payload, {
      timeout: 10000,
    })

    await persistSmsLog({
      alertId,
      recipient,
      provider: config.smsProvider,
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
      provider: config.smsProvider,
      message,
      status: 'failed',
      responseBody: messageText,
    })
  }
}

async function sendIprogsms(alertId: number, recipient: string, message: string, config: SystemConfig) {
  if (!config.smsIprogsmsApiToken) {
    await persistSmsLog({
      alertId,
      recipient,
      provider: config.smsProvider,
      message,
      status: 'failed',
      responseBody: 'Missing iProgSMS API token.',
    })
    return
  }

  const requestPayload = {
    api_token: config.smsIprogsmsApiToken,
    phone_number: recipient,
    message,
    sms_provider: config.smsIprogsmsProvider,
  }

  try {
    const response = await axios.post(config.smsApiUrl, requestPayload, {
      params: requestPayload,
      timeout: 10000,
    })

    await persistSmsLog({
      alertId,
      recipient,
      provider: config.smsProvider,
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
          : 'iProgSMS request failed'

    await persistSmsLog({
      alertId,
      recipient,
      provider: config.smsProvider,
      message,
      status: 'failed',
      responseBody: messageText,
    })
  }
}

export async function sendAlertSmsNotifications(payload: SmsAlertPayload) {
  const config = await getSystemConfig()
  const recipients = await getRecipients(config)
  if (recipients.length === 0) {
    return
  }

  const smsMessage = `[${payload.severity.toUpperCase()}] ${payload.title} | Device: ${payload.deviceName} | ${payload.message}`

  await Promise.all(recipients.map((recipient) => sendSingleSms(payload.alertId, recipient, smsMessage, config)))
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

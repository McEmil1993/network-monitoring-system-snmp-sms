import { apiClient } from '@/services/apiClient'
import type { Alert, AlertDetail, AuditLog, DashboardSummary, Device, DevicePayload, ReportResult, ReportType, SmsLog, SnmpTestResult, SystemConfig } from '@/types/global'

export async function getDashboardSummary() {
  const response = await apiClient.get<DashboardSummary>('/dashboard/summary')
  return response.data
}

export async function getDevices() {
  const response = await apiClient.get<Device[]>('/devices')
  return response.data
}

export async function createDevice(payload: DevicePayload) {
  const response = await apiClient.post<Device>('/devices', payload)
  return response.data
}

export async function updateDevice(deviceId: number, payload: DevicePayload) {
  const response = await apiClient.put<Device>(`/devices/${deviceId}`, payload)
  return response.data
}

export async function deleteDevice(deviceId: number) {
  await apiClient.delete(`/devices/${deviceId}`)
}

export async function testSnmpConnectivity(payload: DevicePayload) {
  const response = await apiClient.post<SnmpTestResult>('/devices/test-snmp', payload)
  return response.data
}

export async function getAlerts(status?: 'open' | 'acknowledged' | 'resolved') {
  const response = await apiClient.get<Alert[]>('/alerts', {
    params: {
      ...(status ? { status } : {}),
      limit: 200,
    },
  })

  return response.data
}

export async function getAlertDetails(alertId: number) {
  const response = await apiClient.get<AlertDetail>(`/alerts/${alertId}/details`)
  return response.data
}

export async function resolveAlert(alertId: number) {
  const response = await apiClient.patch<Alert>(`/alerts/${alertId}/resolve`)
  return response.data
}

export async function acknowledgeAlert(alertId: number) {
  const response = await apiClient.patch<Alert>(`/alerts/${alertId}/acknowledge`)
  return response.data
}

export async function getSmsLogs() {
  const response = await apiClient.get<SmsLog[]>('/sms-logs')
  return response.data
}

export async function getReport(params: {
  type: ReportType
  dateFrom: string
  dateTo: string
  deviceId?: number
}) {
  const response = await apiClient.get<ReportResult>('/reports', {
    params,
  })

  return response.data
}

export async function getAuditLogs(params?: { category?: string; action?: string; limit?: number }) {
  const response = await apiClient.get<AuditLog[]>('/audit-logs', {
    params,
  })

  return response.data
}

export async function recordAuditEvent(payload: {
  category: string
  action: string
  entityType?: string | null
  entityId?: string | number | null
  description: string
  metadata?: Record<string, unknown>
}) {
  await apiClient.post('/audit-logs/events', payload)
}

export async function getSystemConfig() {
  const response = await apiClient.get<SystemConfig>('/system-config')
  return response.data
}

export async function updateSystemConfig(payload: SystemConfig) {
  const response = await apiClient.put<SystemConfig>('/system-config', payload)
  return response.data
}

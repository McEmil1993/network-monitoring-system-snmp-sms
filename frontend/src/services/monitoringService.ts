import { apiClient } from '@/services/apiClient'
import type { Alert, AlertDetail, DashboardSummary, Device, DevicePayload, SmsLog } from '@/types/global'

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

export async function getAlerts(status?: 'open' | 'resolved') {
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

export async function getSmsLogs() {
  const response = await apiClient.get<SmsLog[]>('/sms-logs')
  return response.data
}

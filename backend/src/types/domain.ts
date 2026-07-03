export const DEVICE_PROFILES = ['docker_snmp', 'mikrotik', 'generic_router'] as const
export const DEVICE_TYPES = ['server', 'router', 'switch', 'firewall', 'wireless', 'virtual', 'other'] as const

export type DeviceStatus = 'online' | 'offline' | 'unknown'
export type DeviceProfile = (typeof DEVICE_PROFILES)[number]
export type DeviceType = (typeof DEVICE_TYPES)[number]
export type AlertSeverity = 'info' | 'warning' | 'critical'
export type AlertStatus = 'open' | 'acknowledged' | 'resolved'
export type UserStatus = 'active' | 'inactive' | 'pending' | 'locked'
export type MetricStatus = 'online' | 'offline'

export type AuthUser = {
  id: number
  username: string
  firstName: string
  lastName: string
  role: string
  phone: string
  avatarColor: string
}

export type AuthTokenPayload = {
  sub: string
  username: string
  role: string
}

export type UserListItem = {
  id: number
  employeeId: string
  firstName: string
  lastName: string
  username: string
  email: string
  department: string
  role: string
  status: UserStatus
  location: string
  phone: string
  avatarColor: string
  lastLogin: string | null
  createdAt: string
}

export type DeviceListItem = {
  id: number
  name: string
  ipAddress: string
  port: number
  snmpVersion: string
  community: string
  profile: DeviceProfile
  deviceType: DeviceType
  vendor: string | null
  preferredInterface: string | null
  isActive: boolean
  lastStatus: DeviceStatus
  lastPolledAt: string | null
  lastError: string | null
  systemName: string | null
  uptimeSeconds: number | null
  cpuUsagePercent: number | null
  memoryUsagePercent: number | null
  trafficInBps: number | null
  trafficOutBps: number | null
  recordedAt: string | null
}

export type AlertListItem = {
  id: number
  deviceId: number
  deviceName: string
  ruleKey: string
  severity: AlertSeverity
  title: string
  message: string
  status: AlertStatus
  triggeredAt: string
  acknowledgedAt: string | null
  acknowledgedByUserId: number | null
  acknowledgedByName: string | null
  resolvedAt: string | null
}

export type SmsLogItem = {
  id: number
  alertId: number | null
  recipient: string
  provider: string
  message: string
  status: string
  responseBody: string | null
  sentAt: string
}

export type MetricQueueItem = {
  deviceId: number
  recordedAt: string
  status: MetricStatus
  systemName: string | null
  uptimeSeconds: number | null
  cpuUsagePercent: number | null
  memoryUsagePercent: number | null
  trafficInBps: number | null
  trafficOutBps: number | null
  errorMessage: string | null
}

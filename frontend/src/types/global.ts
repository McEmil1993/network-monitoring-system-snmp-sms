export type UserStatus = 'active' | 'inactive' | 'pending' | 'locked'

export type UserRole =
  | 'Administrator'
  | 'Network Engineer'
  | 'Support Specialist'
  | 'Auditor'
  | 'Technician'
  | 'Supervisor'
  | 'Analyst'

export interface User {
  id: number
  employee_id: string
  first_name: string
  last_name: string
  username: string
  email: string
  department: string
  role: UserRole
  status: UserStatus
  location: string
  phone: string
  avatar_color: string
  last_login: string | null
  created_at: string
}

export interface UserPayload {
  employee_id: string
  first_name: string
  last_name: string
  username: string
  email: string
  department: string
  role: string
  status: UserStatus
  location: string
  phone: string
}

export interface AuthUser {
  id: number
  username: string
  first_name: string
  last_name: string
  role: string
  phone: string
  avatar_color: string
}

export interface DashboardStat {
  id: string
  label: string
  value: number
  change: number
  description: string
  tone: 'brand' | 'amber' | 'emerald' | 'rose'
  icon: 'signal' | 'bell' | 'users' | 'chart'
}

export interface TrafficPoint {
  label: string
  online: number
  warning: number
  offline: number
}

export interface ActivityItem {
  id: number
  title: string
  description: string
  type: 'success' | 'warning' | 'info' | 'danger'
  actor: string
  timestamp: string
}

export interface QuickLink {
  id: number
  title: string
  description: string
}

export type DeviceStatus = 'online' | 'offline' | 'unknown'
export type DeviceProfile = 'docker_snmp' | 'mikrotik' | 'generic_router'
export type DeviceType = 'server' | 'router' | 'switch' | 'firewall' | 'wireless' | 'virtual' | 'other'
export type AlertSeverity = 'info' | 'warning' | 'critical'
export type AlertStatus = 'open' | 'resolved'

export interface Device {
  id: number
  name: string
  ipAddress: string
  port: number
  snmpVersion: '1' | '2c'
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
  trafficInBps: number | null
  trafficOutBps: number | null
  recordedAt: string | null
}

export interface DevicePayload {
  name: string
  ipAddress: string
  port: number
  snmpVersion: '1' | '2c'
  community: string
  profile: DeviceProfile
  deviceType: DeviceType
  vendor: string
  preferredInterface: string
  isActive: boolean
}

export interface Alert {
  id: number
  deviceId: number
  deviceName: string
  ruleKey: string
  severity: AlertSeverity
  title: string
  message: string
  status: AlertStatus
  triggeredAt: string
  resolvedAt: string | null
}

export interface AlertMetricSnapshot {
  status: 'online' | 'offline'
  systemName: string | null
  uptimeSeconds: number | null
  trafficInBps: number | null
  trafficOutBps: number | null
  errorMessage: string | null
  recordedAt: string
}

export interface AlertDetail {
  alert: Alert
  device: {
    id: number
    name: string
    ipAddress: string
    port: number
    profile: DeviceProfile
    snmpVersion: '1' | '2c'
    lastStatus: DeviceStatus
    lastPolledAt: string | null
    lastError: string | null
  }
  rule: {
    key: string
    thresholdValue: number | null
    cooldownSeconds: number | null
  }
  latestMetric: AlertMetricSnapshot | null
  recentMetrics: AlertMetricSnapshot[]
  analysis: {
    summary: string
    likelyCause: string
    attackLikelihood: 'low' | 'monitor' | 'elevated' | 'unknown'
    sourceVisibility: string
    recommendedAction: string
  }
}

export interface SmsLog {
  id: number
  alertId: number | null
  recipient: string
  provider: string
  message: string
  status: string
  responseBody: string | null
  sentAt: string
}

export interface DashboardSummary {
  stats: {
    totalDevices: number
    onlineDevices: number
    offlineDevices: number
    openAlerts: number
    smsSent: number
  }
  trafficSeries: Array<{
    timestamp: string
    inboundBps: number
    outboundBps: number
  }>
  uptimeSeries: Array<{
    deviceId: number
    deviceName: string
    uptimeSeconds: number
  }>
  deviceStatus: Array<{
    id: number
    name: string
    profile: string
    lastStatus: DeviceStatus
    lastPolledAt: string | null
    trafficInBps: number
    trafficOutBps: number
  }>
  recentAlerts: Array<{
    id: number
    deviceName: string
    severity: AlertSeverity
    title: string
    message: string
    status: string
    triggeredAt: string
  }>
  recentSmsLogs: Array<{
    id: number
    recipient: string
    provider: string
    status: string
    sentAt: string
  }>
}

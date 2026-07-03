export const APP_NAME = 'SNMP Monitoring'
export const USER_PAGE_SIZE = 10
export const USER_PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const

export const ROUTES = {
  dashboard: '/',
  users: '/users',
  devices: '/devices',
  alerts: '/alerts',
  auditLogs: '/audit-logs',
  reports: '/reports',
  systemConfig: '/system-config',
  smsLogs: '/sms-logs',
  login: '/login',
}

export const PROFILE_OPTIONS = [
  { label: 'Docker SNMP', value: 'docker_snmp' },
  { label: 'MikroTik', value: 'mikrotik' },
  { label: 'Generic Router', value: 'generic_router' },
] as const

export const DEVICE_TYPE_OPTIONS = [
  { label: 'Server', value: 'server' },
  { label: 'Router', value: 'router' },
  { label: 'Switch', value: 'switch' },
  { label: 'Firewall', value: 'firewall' },
  { label: 'Wireless', value: 'wireless' },
  { label: 'Virtual', value: 'virtual' },
  { label: 'Other', value: 'other' },
] as const

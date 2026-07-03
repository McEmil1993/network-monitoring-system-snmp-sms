import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline'

import { DataTable } from '@/components/common/DataTable'
import { StatusBadge } from '@/components/monitoring/StatusBadge'
import { Button } from '@/components/ui/Button'
import type { Device } from '@/types/global'
import { formatBandwidth, formatDateTime, formatPercent, formatUptime } from '@/utils/formatters'

type DevicesTableProps = {
  devices: Device[]
  loading: boolean
  error: string
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  onEdit: (device: Device) => void
  onDelete: (device: Device) => void
}

export function DevicesTable({
  devices,
  loading,
  error,
  page,
  totalPages,
  onPageChange,
  onEdit,
  onDelete,
}: DevicesTableProps) {
  return (
    <DataTable
      columns={[
        {
          header: 'Device',
          cell: (device) => (
            <div>
              <p className="font-medium text-[color:var(--color-text-strong)]">{device.name}</p>
              <p className="text-xs text-[color:var(--color-muted)]">
                {device.deviceType}
                {device.vendor ? ` | ${device.vendor}` : ''}
                {device.isActive ? ' | Active polling enabled' : ' | Inactive'}
              </p>
            </div>
          ),
        },
        {
          header: 'Endpoint',
          cell: (device) => (
            <div>
              <p className="font-medium text-[color:var(--color-text-strong)]">
                {device.ipAddress}:{device.port}
              </p>
              <p className="text-xs text-[color:var(--color-muted)]">
                SNMP {device.snmpVersion} / {device.community}
              </p>
              {device.preferredInterface ? (
                <p className="text-xs text-[color:var(--color-muted)]">Interface: {device.preferredInterface}</p>
              ) : null}
            </div>
          ),
        },
        {
          header: 'Profile',
          cell: (device) => (
            <div>
              <p className="font-medium text-[color:var(--color-text-strong)]">{device.profile}</p>
              <p className="text-xs text-[color:var(--color-muted)]">{device.deviceType}</p>
            </div>
          ),
        },
        {
          header: 'Status',
          cell: (device) => (
            <div className="space-y-2">
              <StatusBadge status={device.lastStatus} />
              <p className="text-xs text-[color:var(--color-muted)]">
                {device.lastPolledAt ? formatDateTime(device.lastPolledAt) : 'Not polled yet'}
              </p>
            </div>
          ),
        },
        {
          header: 'System',
          cell: (device) => (
            <div>
              <p>{device.systemName || 'Unavailable'}</p>
              {device.lastError ? <p className="text-xs text-[#bf4a4a]">{device.lastError}</p> : null}
            </div>
          ),
        },
        {
          header: 'Health',
          cell: (device) => (
            <div>
              <p>CPU: {formatPercent(device.cpuUsagePercent)}</p>
              <p className="text-xs text-[color:var(--color-muted)]">
                Memory: {formatPercent(device.memoryUsagePercent)}
              </p>
              <p className="text-xs text-[color:var(--color-muted)]">
                Uptime: {formatUptime(device.uptimeSeconds)}
              </p>
            </div>
          ),
        },
        {
          header: 'Traffic',
          cell: (device) => (
            <div>
              <p>IN: {formatBandwidth(device.trafficInBps)}</p>
              <p className="text-xs text-[color:var(--color-muted)]">
                OUT: {formatBandwidth(device.trafficOutBps)}
              </p>
            </div>
          ),
        },
        {
          header: 'Actions',
          cell: (device) => (
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => onEdit(device)}>
                <PencilSquareIcon className="size-4" />
                Edit
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onDelete(device)}>
                <TrashIcon className="size-4" />
                Delete
              </Button>
            </div>
          ),
        },
      ]}
      items={devices}
      keyExtractor={(device) => device.id}
      loading={loading}
      error={error}
      emptyTitle="No devices found"
      emptyDescription="Try changing your search or profile filter to see more device records."
      page={page}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  )
}

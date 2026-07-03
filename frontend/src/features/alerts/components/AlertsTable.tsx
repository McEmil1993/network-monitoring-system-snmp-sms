import { EyeIcon } from '@heroicons/react/24/outline'

import { DataTable } from '@/components/common/DataTable'
import { SeverityBadge } from '@/components/monitoring/SeverityBadge'
import { Button } from '@/components/ui/Button'
import type { Alert } from '@/types/global'
import { formatDateTime } from '@/utils/formatters'

type AlertsTableProps = {
  alerts: Alert[]
  loading: boolean
  error: string
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  onViewAlert: (alert: Alert) => void
}

export function AlertsTable({
  alerts,
  loading,
  error,
  page,
  totalPages,
  onPageChange,
  onViewAlert,
}: AlertsTableProps) {
  return (
    <DataTable
      columns={[
        {
          header: 'Alert',
          cell: (alert) => (
            <div>
              <p className="font-medium text-[color:var(--color-text-strong)]">{alert.title}</p>
              <p className="text-xs text-[color:var(--color-muted)]">{alert.message}</p>
            </div>
          ),
        },
        {
          header: 'Device',
          cell: (alert) => (
            <div>
              <p className="font-medium text-[color:var(--color-text-strong)]">{alert.deviceName}</p>
              <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">{alert.ruleKey}</p>
            </div>
          ),
        },
        {
          header: 'Severity',
          cell: (alert) => <SeverityBadge severity={alert.severity} />,
        },
        {
          header: 'Status',
          cell: (alert) => (
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--color-text-strong)]">
              {alert.status}
            </span>
          ),
        },
        {
          header: 'Triggered',
          cell: (alert) => formatDateTime(alert.triggeredAt),
        },
        {
          header: 'Acknowledged',
          cell: (alert) =>
            alert.acknowledgedAt
              ? `${formatDateTime(alert.acknowledgedAt)}${alert.acknowledgedByName ? ` by ${alert.acknowledgedByName}` : ''}`
              : 'Not acknowledged',
        },
        {
          header: 'Resolved',
          cell: (alert) => (alert.resolvedAt ? formatDateTime(alert.resolvedAt) : 'Pending'),
        },
        {
          header: 'Actions',
          cell: (alert) => (
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => onViewAlert(alert)}>
                <EyeIcon className="size-4" />
                View details
              </Button>
            </div>
          ),
        },
      ]}
      items={alerts}
      keyExtractor={(alert) => alert.id}
      loading={loading}
      error={error}
      emptyTitle="No alerts found"
      emptyDescription="Try changing your status, severity, or search filter to see more alert records."
      page={page}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  )
}

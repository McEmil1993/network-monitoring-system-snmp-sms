import { SearchBar } from '@/components/common/SearchBar'
import { USER_PAGE_SIZE_OPTIONS } from '@/utils/constants'
import { cn } from '@/utils/helpers'

import type { AlertSeverityFilter, AlertStatusFilter } from '@/features/alerts/types'

const statusOptions: Array<{ label: string; value: AlertStatusFilter }> = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'Acknowledged', value: 'acknowledged' },
  { label: 'Resolved', value: 'resolved' },
]

const severityOptions: Array<{ label: string; value: AlertSeverityFilter }> = [
  { label: 'All severities', value: 'all' },
  { label: 'Info', value: 'info' },
  { label: 'Warning', value: 'warning' },
  { label: 'Critical', value: 'critical' },
]

type AlertsToolbarProps = {
  searchValue: string
  statusFilter: AlertStatusFilter
  severityFilter: AlertSeverityFilter
  pageSize: number
  onSearchChange: (value: string) => void
  onStatusFilterChange: (value: AlertStatusFilter) => void
  onSeverityFilterChange: (value: AlertSeverityFilter) => void
  onPageSizeChange: (value: number) => void
}

export function AlertsToolbar({
  searchValue,
  statusFilter,
  severityFilter,
  pageSize,
  onSearchChange,
  onStatusFilterChange,
  onSeverityFilterChange,
  onPageSizeChange,
}: AlertsToolbarProps) {
  return (
    <div className="w-full space-y-3">
      <div className="flex flex-col gap-3 pt-2 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[color:var(--color-text-strong)]">Status filter:</span>
          {statusOptions.map((option) => {
            const isActive = statusFilter === option.value

            return (
              <label
                key={option.value}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm transition',
                  isActive
                    ? 'border-[#2d6b9e] bg-[#eef5fb] text-[color:var(--color-text-strong)]'
                    : 'border-[color:var(--color-line)] bg-white text-[color:var(--color-text)] hover:bg-[#f7f9fb]',
                )}
              >
                <input
                  type="radio"
                  name="alert-status-filter"
                  value={option.value}
                  checked={isActive}
                  onChange={() => onStatusFilterChange(option.value)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    'flex size-4 items-center justify-center rounded-full border',
                    isActive ? 'border-[#2d6b9e]' : 'border-[#8ba0b3]',
                  )}
                >
                  <span className={cn('size-2 rounded-full', isActive ? 'bg-[#3481c2]' : 'bg-transparent')} />
                </span>
                {option.label}
              </label>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[color:var(--color-text-strong)]">Severity:</span>
          <label className="flex h-10 min-w-[144px] items-center rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm text-[color:var(--color-text)]">
            <select
              value={severityFilter}
              onChange={(event) => onSeverityFilterChange(event.target.value as AlertSeverityFilter)}
              className="w-full bg-transparent outline-none"
            >
              {severityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <span className="text-sm font-medium text-[color:var(--color-text-strong)]">Show entries:</span>
          <label className="flex h-10 min-w-[96px] items-center rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm text-[color:var(--color-text)]">
            <select
              value={pageSize}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
              className="w-full bg-transparent outline-none"
            >
              {USER_PAGE_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="w-full">
        <SearchBar
          value={searchValue}
          onChange={onSearchChange}
          placeholder="Search by alert title, message, device, or rule"
        />
      </div>
    </div>
  )
}

import { PlusIcon } from '@heroicons/react/24/outline'

import { SearchBar } from '@/components/common/SearchBar'
import { Button } from '@/components/ui/Button'
import { USER_PAGE_SIZE_OPTIONS } from '@/utils/constants'
import { cn } from '@/utils/helpers'

import type { DeviceActivityFilter, DeviceProfileFilter } from '@/features/devices/types'

const profileOptions: Array<{ label: string; value: DeviceProfileFilter }> = [
  { label: 'All', value: 'all' },
  { label: 'Docker', value: 'docker_snmp' },
  { label: 'MikroTik', value: 'mikrotik' },
  { label: 'Generic', value: 'generic_router' },
]

const activityOptions: Array<{ label: string; value: DeviceActivityFilter }> = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
]

type DevicesToolbarProps = {
  searchValue: string
  profileFilter: DeviceProfileFilter
  activityFilter: DeviceActivityFilter
  pageSize: number
  onSearchChange: (value: string) => void
  onProfileFilterChange: (value: DeviceProfileFilter) => void
  onActivityFilterChange: (value: DeviceActivityFilter) => void
  onPageSizeChange: (value: number) => void
  onCreate: () => void
}

export function DevicesToolbar({
  searchValue,
  profileFilter,
  activityFilter,
  pageSize,
  onSearchChange,
  onProfileFilterChange,
  onActivityFilterChange,
  onPageSizeChange,
  onCreate,
}: DevicesToolbarProps) {
  return (
    <div className="w-full space-y-3">
      <div className="flex flex-col gap-3 pt-2">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-[color:var(--color-text-strong)]">Profile:</span>
            {profileOptions.map((option) => {
              const isActive = profileFilter === option.value

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onProfileFilterChange(option.value)}
                  className={cn(
                    'rounded-md border px-3 py-2 text-sm transition',
                    isActive
                      ? 'border-[#2d6b9e] bg-[#eef5fb] text-[color:var(--color-text-strong)]'
                      : 'border-[color:var(--color-line)] bg-white text-[color:var(--color-text)] hover:bg-[#f7f9fb]',
                  )}
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-[color:var(--color-text-strong)]">Polling:</span>
            {activityOptions.map((option) => {
              const isActive = activityFilter === option.value

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onActivityFilterChange(option.value)}
                  className={cn(
                    'rounded-md border px-3 py-2 text-sm transition',
                    isActive
                      ? 'border-[#2d6b9e] bg-[#eef5fb] text-[color:var(--color-text-strong)]'
                      : 'border-[color:var(--color-line)] bg-white text-[color:var(--color-text)] hover:bg-[#f7f9fb]',
                  )}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="min-w-0 flex-1">
            <SearchBar
              value={searchValue}
              onChange={onSearchChange}
              placeholder="Search by device name, endpoint, profile, type, vendor, interface, or system name"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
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

            <Button onClick={onCreate}>
              <PlusIcon className="size-4" />
              Add device
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

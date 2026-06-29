import { PlusIcon } from '@heroicons/react/24/outline'

import { Button } from '@/components/ui/Button'
import { SearchBar } from '@/components/common/SearchBar'
import { USER_PAGE_SIZE_OPTIONS } from '@/utils/constants'
import { cn } from '@/utils/helpers'

import type { UserStatusFilter } from '@/features/users/types'

const statusOptions: Array<{ label: string; value: UserStatusFilter }> = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
  { label: 'Pending', value: 'pending' },
  { label: 'Locked', value: 'locked' },
]

type UsersToolbarProps = {
  searchValue: string
  statusFilter: UserStatusFilter
  pageSize: number
  onSearchChange: (value: string) => void
  onStatusFilterChange: (value: UserStatusFilter) => void
  onPageSizeChange: (value: number) => void
  onCreateUser: () => void
}

export function UsersToolbar({
  searchValue,
  statusFilter,
  pageSize,
  onSearchChange,
  onStatusFilterChange,
  onPageSizeChange,
  onCreateUser,
}: UsersToolbarProps) {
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
                  name="status-filter"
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
                  <span
                    className={cn('size-2 rounded-full', isActive ? 'bg-[#3481c2]' : 'bg-transparent')}
                  />
                </span>
                {option.label}
              </label>
            )
          })}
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
          <Button onClick={onCreateUser}>
            <PlusIcon className="size-4" />
            Add user
          </Button>
        </div>
      </div>
      <div className="w-full">
        <SearchBar
          value={searchValue}
          onChange={onSearchChange}
          placeholder="Search by name, role, department, or email"
        />
      </div>
    </div>
  )
}

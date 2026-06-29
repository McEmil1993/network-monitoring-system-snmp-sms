import { EyeIcon, PencilSquareIcon } from '@heroicons/react/24/outline'

import { DataTable } from '@/components/common/DataTable'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { UserStatusBadge } from '@/features/users/components/UserStatusBadge'
import type { User } from '@/types/global'
import { formatDateTime } from '@/utils/formatters'

type UsersTableProps = {
  users: User[]
  loading: boolean
  error: string | null
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  onViewUser: (user: User) => void
  onEditUser: (user: User) => void
}

export function UsersTable({
  users,
  loading,
  error,
  page,
  totalPages,
  onPageChange,
  onViewUser,
  onEditUser,
}: UsersTableProps) {
  return (
    <DataTable
      columns={[
        {
          header: 'User',
          cell: (user) => (
            <div className="flex items-center gap-3">
              <Avatar user={user} size="sm" />
              <div>
                <p className="font-medium text-[color:var(--color-text-strong)]">
                  {user.first_name} {user.last_name}
                </p>
                <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                  {user.employee_id}
                </p>
              </div>
            </div>
          ),
        },
        {
          header: 'Access',
          cell: (user) => (
            <div>
              <p className="font-medium text-[color:var(--color-text-strong)]">{user.email}</p>
              <p className="text-sm text-[color:var(--color-muted)]">{user.username}</p>
            </div>
          ),
        },
        {
          header: 'Role',
          cell: (user) => (
            <div>
              <p className="font-medium text-[color:var(--color-text-strong)]">{user.role}</p>
              <p className="text-sm text-[color:var(--color-muted)]">{user.department}</p>
            </div>
          ),
        },
        {
          header: 'Status',
          cell: (user) => <UserStatusBadge status={user.status} />,
        },
        {
          header: 'Last Login',
          cell: (user) => (user.last_login ? formatDateTime(user.last_login) : 'Never'),
        },
        {
          header: 'Actions',
          cell: (user) => (
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => onViewUser(user)}>
                <EyeIcon className="size-4" />
                View
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onEditUser(user)}>
                <PencilSquareIcon className="size-4" />
                Edit
              </Button>
            </div>
          ),
        },
      ]}
      items={users}
      keyExtractor={(user) => user.id}
      loading={loading}
      error={error}
      emptyTitle="No users found"
      emptyDescription="Try changing your search or status filter to see more records."
      page={page}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  )
}

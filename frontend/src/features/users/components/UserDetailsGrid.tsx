import type { User } from '@/types/global'
import { formatDateTime } from '@/utils/formatters'

type UserDetailsGridProps = {
  user: User
}

export function UserDetailsGrid({ user }: UserDetailsGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <DetailItem label="Employee ID" value={user.employee_id} />
      <DetailItem label="Username" value={user.username} />
      <DetailItem label="Email" value={user.email} />
      <DetailItem label="Role" value={user.role} />
      <DetailItem label="Department" value={user.department} />
      <DetailItem label="Location" value={user.location} />
      <DetailItem label="Phone" value={user.phone} />
      <DetailItem label="Created" value={formatDateTime(user.created_at)} />
      <DetailItem label="Last login" value={user.last_login ? formatDateTime(user.last_login) : 'Never'} />
    </div>
  )
}

type DetailItemProps = {
  label: string
  value: string
}

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div className="rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-shell)] p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--color-muted)]">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium text-[color:var(--color-text-strong)]">{value}</p>
    </div>
  )
}

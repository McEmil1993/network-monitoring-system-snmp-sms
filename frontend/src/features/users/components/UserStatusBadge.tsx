import { Badge } from '@/components/ui/Badge'
import type { UserStatus } from '@/types/global'

type UserStatusBadgeProps = {
  status: UserStatus
}

const toneMap = {
  active: 'success',
  inactive: 'neutral',
  locked: 'danger',
  pending: 'warning',
} as const

export function UserStatusBadge({ status }: UserStatusBadgeProps) {
  return <Badge tone={toneMap[status]}>{status}</Badge>
}

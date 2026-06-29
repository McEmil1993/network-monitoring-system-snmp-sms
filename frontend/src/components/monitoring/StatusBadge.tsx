import { Badge } from '@/components/ui/Badge'
import type { DeviceStatus } from '@/types/global'

type StatusBadgeProps = {
  status: DeviceStatus
}

const toneMap = {
  online: 'success',
  offline: 'danger',
  unknown: 'neutral',
} as const

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge tone={toneMap[status]}>{status}</Badge>
}

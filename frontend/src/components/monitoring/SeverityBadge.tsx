import { Badge } from '@/components/ui/Badge'
import type { AlertSeverity } from '@/types/global'

type SeverityBadgeProps = {
  severity: AlertSeverity
}

const toneMap = {
  info: 'brand',
  warning: 'warning',
  critical: 'danger',
} as const

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  return <Badge tone={toneMap[severity]}>{severity}</Badge>
}

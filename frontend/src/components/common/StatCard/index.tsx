import {
  BellAlertIcon,
  ChartBarSquareIcon,
  SignalIcon,
  UsersIcon,
} from '@heroicons/react/24/outline'

import { Card } from '@/components/ui/Card'
import type { DashboardStat } from '@/types/global'
import { formatCompactNumber } from '@/utils/formatters'
import { toPercentage } from '@/utils/helpers'

const iconMap = {
  bell: BellAlertIcon,
  chart: ChartBarSquareIcon,
  signal: SignalIcon,
  users: UsersIcon,
}

const toneMap = {
  amber: 'bg-[#fff6e8] text-[#c87922]',
  brand: 'bg-[color:var(--color-brand-50)] text-[color:var(--color-brand-500)]',
  emerald: 'bg-[#ecfbf4] text-[#138a63]',
  rose: 'bg-[#feeeee] text-[#bf4a4a]',
}

type StatCardProps = {
  stat: DashboardStat
}

export function StatCard({ stat }: StatCardProps) {
  const Icon = iconMap[stat.icon]

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4 border-b border-[color:var(--color-line)] pb-4">
        <div className="space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
            {stat.label}
          </span>
          <div className="space-y-2">
            <p className="font-display text-3xl font-semibold text-[color:var(--color-text-strong)]">
              {formatCompactNumber(stat.value)}
            </p>
            <p className="text-sm text-[color:var(--color-muted)]">{stat.description}</p>
          </div>
        </div>
        <span className={`flex size-10 items-center justify-center rounded-md ${toneMap[stat.tone]}`}>
          <Icon className="size-6" />
        </span>
      </div>
      <p className="mt-4 text-sm font-medium text-[color:var(--color-text-strong)]">{toPercentage(stat.change)} from last cycle</p>
    </Card>
  )
}

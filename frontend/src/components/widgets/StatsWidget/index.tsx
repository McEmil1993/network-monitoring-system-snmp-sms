import { StatCard } from '@/components/common/StatCard'
import type { DashboardStat } from '@/types/global'

type StatsWidgetProps = {
  stats: DashboardStat[]
}

export function StatsWidget({ stats }: StatsWidgetProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </section>
  )
}

import { Box } from '@/components/ui/Box'
import type { TrafficPoint } from '@/types/global'

type ChartWidgetProps = {
  data: TrafficPoint[]
}

export function ChartWidget({ data }: ChartWidgetProps) {
  const maxValue = Math.max(...data.map((entry) => entry.online + entry.warning + entry.offline), 1)

  return (
    <Box
      title="Network Health Trend"
      description="Static monthly monitor snapshot that you can later replace with backend-driven analytics."
    >
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <Legend label="Online" color="bg-[color:var(--color-brand-500)]" />
          <Legend label="Warnings" color="bg-[#d98a1f]" />
          <Legend label="Offline" color="bg-[#bf4a4a]" />
        </div>
        <div className="grid grid-cols-5 gap-3">
          {data.map((entry) => {
            const onlineHeight = (entry.online / maxValue) * 220
            const warningHeight = (entry.warning / maxValue) * 220
            const offlineHeight = (entry.offline / maxValue) * 220

            return (
              <div key={entry.label} className="flex min-w-0 flex-col items-center gap-3">
                <div className="flex h-60 w-full items-end justify-center gap-1 rounded-md border border-[color:var(--color-line)] bg-[#f7f9fb] p-4">
                  <span
                    className="w-4 bg-[color:var(--color-brand-500)] sm:w-5"
                    style={{ height: `${onlineHeight}px` }}
                  />
                  <span
                    className="w-4 bg-[#d98a1f] sm:w-5"
                    style={{ height: `${warningHeight}px` }}
                  />
                  <span
                    className="w-4 bg-[#bf4a4a] sm:w-5"
                    style={{ height: `${offlineHeight}px` }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-[color:var(--color-text-strong)]">{entry.label}</p>
                  <p className="text-xs text-[color:var(--color-muted)]">{entry.online + entry.warning + entry.offline} nodes</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Box>
  )
}

type LegendProps = {
  label: string
  color: string
}

function Legend({ label, color }: LegendProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-[color:var(--color-text)]">
      <span className={`size-3 rounded-full ${color}`} />
      {label}
    </div>
  )
}

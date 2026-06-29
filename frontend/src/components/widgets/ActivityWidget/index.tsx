import { Box } from '@/components/ui/Box'
import type { ActivityItem } from '@/types/global'
import { formatDateTime } from '@/utils/formatters'

const activityToneMap = {
  danger: 'bg-[#bf4a4a]',
  info: 'bg-[color:var(--color-brand-500)]',
  success: 'bg-[#138a63]',
  warning: 'bg-[#d98a1f]',
}

type ActivityWidgetProps = {
  items: ActivityItem[]
}

export function ActivityWidget({ items }: ActivityWidgetProps) {
  return (
    <Box
      title="Recent Activity"
      description="Operational notes from the same static JSON source used across the dashboard."
    >
      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex gap-4 rounded-md border border-[color:var(--color-line)] bg-[#fbfcfd] px-4 py-4"
          >
            <span className={`mt-2 size-3 rounded-full ${activityToneMap[item.type]}`} />
            <div className="min-w-0 space-y-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-medium text-[color:var(--color-text-strong)]">{item.title}</h3>
                <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                  {formatDateTime(item.timestamp)}
                </p>
              </div>
              <p className="text-sm leading-6 text-[color:var(--color-text)]">{item.description}</p>
              <p className="text-sm text-[color:var(--color-muted)]">Updated by {item.actor}</p>
            </div>
          </article>
        ))}
      </div>
    </Box>
  )
}

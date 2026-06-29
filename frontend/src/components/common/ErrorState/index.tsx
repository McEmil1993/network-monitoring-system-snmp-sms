import { ArrowPathIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

type ErrorStateProps = {
  title: string
  description: string
  onRetry?: () => void
}

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  return (
    <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-[#feeeee] text-[#bf4a4a]">
          <ExclamationTriangleIcon className="size-6" />
        </span>
        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold text-[color:var(--color-text-strong)]">{title}</h3>
          <p className="text-sm text-[color:var(--color-muted)]">{description}</p>
        </div>
      </div>
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry}>
          <ArrowPathIcon className="size-4" />
          Retry
        </Button>
      ) : null}
    </Card>
  )
}

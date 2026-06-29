import { DocumentMagnifyingGlassIcon } from '@heroicons/react/24/outline'

import { Card } from '@/components/ui/Card'

type EmptyStateProps = {
  title: string
  description: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center justify-center gap-3 p-10 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-[color:var(--color-shell)] text-[color:var(--color-brand-500)]">
        <DocumentMagnifyingGlassIcon className="size-7" />
      </span>
      <div className="space-y-1">
        <h3 className="font-display text-lg font-semibold text-[color:var(--color-text-strong)]">{title}</h3>
        <p className="mx-auto max-w-md text-sm text-[color:var(--color-muted)]">{description}</p>
      </div>
    </Card>
  )
}

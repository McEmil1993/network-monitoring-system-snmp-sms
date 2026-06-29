import type { PropsWithChildren, ReactNode } from 'react'

import { Card } from '@/components/ui/Card'

type BoxProps = PropsWithChildren<{
  title: string
  description?: string
  action?: ReactNode
}>

export function Box({ title, description, action, children }: BoxProps) {
  const hasHeader = Boolean(title || description || action)

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-col gap-4">
        {hasHeader ? (
          <div className="flex flex-col gap-3 border-b border-[color:var(--color-line)] pb-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              {title ? (
                <h2 className="font-display text-base font-semibold text-[color:var(--color-text-strong)]">
                  {title}
                </h2>
              ) : null}
              {description ? <p className="text-sm text-[color:var(--color-muted)]">{description}</p> : null}
            </div>
            {action}
          </div>
        ) : null}
        {children}
      </div>
    </Card>
  )
}

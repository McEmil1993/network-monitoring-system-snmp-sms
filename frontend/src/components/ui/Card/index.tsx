import type { HTMLAttributes, PropsWithChildren } from 'react'

import { cn } from '@/utils/helpers'

export function Card({ children, className, ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        'panel-border panel-surface rounded-md shadow-[var(--shadow-panel)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

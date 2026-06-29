import type { PropsWithChildren } from 'react'

import { cn } from '@/utils/helpers'

type BadgeProps = PropsWithChildren<{
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'neutral'
}>

const toneClasses = {
  brand: 'bg-[color:var(--color-brand-50)] text-[color:var(--color-brand-600)]',
  success: 'bg-[#ecfbf4] text-[#138a63]',
  warning: 'bg-[#fff6e8] text-[#c87922]',
  danger: 'bg-[#feeeee] text-[#bf4a4a]',
  neutral: 'bg-[color:var(--color-shell)] text-[color:var(--color-text)]',
}

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em]',
        toneClasses[tone],
      )}
    >
      {children}
    </span>
  )
}

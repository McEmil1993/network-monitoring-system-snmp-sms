import type { InputHTMLAttributes, ReactNode } from 'react'

import { cn } from '@/utils/helpers'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  hint?: string
  error?: string
  icon?: ReactNode
}

export function Input({ label, hint, error, icon, className, ...props }: InputProps) {
  return (
    <label className="flex w-full flex-col gap-2">
      {label ? (
        <span className="text-sm font-medium tracking-[0.02em] text-[color:var(--color-text-strong)]">
          {label}
        </span>
      ) : null}
      <span
        className={cn(
          'flex h-10 items-center gap-3 rounded-md border bg-white px-3 transition focus-within:border-[color:var(--color-brand-400)] focus-within:ring-2 focus-within:ring-[color:var(--color-brand-100)]',
          error ? 'border-[#d99090]' : 'border-[color:var(--color-line)]',
        )}
      >
        {icon ? <span className="text-[color:var(--color-muted)]">{icon}</span> : null}
        <input
          className={cn(
            'w-full border-none bg-transparent text-sm text-[color:var(--color-text-strong)] outline-none placeholder:text-[color:var(--color-muted)]',
            className,
          )}
          {...props}
        />
      </span>
      {error ? <span className="text-sm text-[#bf4a4a]">{error}</span> : null}
      {!error && hint ? <span className="text-sm text-[color:var(--color-muted)]">{hint}</span> : null}
    </label>
  )
}

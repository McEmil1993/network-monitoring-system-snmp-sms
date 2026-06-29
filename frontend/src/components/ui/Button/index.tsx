import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

import { cn } from '@/utils/helpers'

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    fullWidth?: boolean
  }
>

const variantClasses = {
  primary:
    'border border-[#2d6b9e] bg-[color:var(--color-brand-500)] text-white hover:bg-[color:var(--color-brand-600)]',
  secondary:
    'border border-[color:var(--color-line)] bg-[#f7f9fb] text-[color:var(--color-text-strong)] hover:bg-[color:var(--color-shell)]',
  ghost:
    'border border-transparent bg-transparent text-[color:var(--color-text)] hover:border-[color:var(--color-line)] hover:bg-white',
  danger:
    'border border-[#a33c3c] bg-[#bf4a4a] text-white hover:bg-[#a33c3c]',
}

const sizeClasses = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-sm',
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

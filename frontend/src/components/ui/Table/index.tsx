import type { PropsWithChildren, TableHTMLAttributes, ThHTMLAttributes, TdHTMLAttributes } from 'react'

import { cn } from '@/utils/helpers'

export function Table({ className, children, ...props }: PropsWithChildren<TableHTMLAttributes<HTMLTableElement>>) {
  return (
    <div className="overflow-hidden rounded-md border border-[color:var(--color-line)] bg-white">
      <div className="scrollbar-thin overflow-x-auto">
        <table className={cn('min-w-full border-collapse', className)} {...props}>
          {children}
        </table>
      </div>
    </div>
  )
}

export function TableHeadCell({
  className,
  children,
  ...props
}: PropsWithChildren<ThHTMLAttributes<HTMLTableCellElement>>) {
  return (
    <th
      className={cn(
        'bg-[#eef3f7] px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[#5f6f7d]',
        className,
      )}
      {...props}
    >
      {children}
    </th>
  )
}

export function TableCell({
  className,
  children,
  ...props
}: PropsWithChildren<TdHTMLAttributes<HTMLTableCellElement>>) {
  return (
    <td
      className={cn(
        'border-t border-[color:var(--color-line)] px-4 py-3 align-middle text-sm text-[color:var(--color-text)]',
        className,
      )}
      {...props}
    >
      {children}
    </td>
  )
}

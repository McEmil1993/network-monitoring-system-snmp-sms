import type { ReactNode } from 'react'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Pagination } from '@/components/ui/Pagination'
import { Skeleton } from '@/components/ui/Skeleton'
import { Table, TableCell, TableHeadCell } from '@/components/ui/Table'

type DataTableColumn<T> = {
  header: string
  cell: (item: T) => ReactNode
  className?: string
}

type DataTableProps<T> = {
  columns: DataTableColumn<T>[]
  items: T[]
  keyExtractor: (item: T) => string | number
  loading?: boolean
  error?: string | null
  emptyTitle: string
  emptyDescription: string
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function DataTable<T>({
  columns,
  items,
  keyExtractor,
  loading,
  error,
  emptyTitle,
  emptyDescription,
  page,
  totalPages,
  onPageChange,
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    )
  }

  if (error) {
    return <ErrorState title="Unable to render table" description={error} />
  }

  if (!items.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <div className="space-y-5">
      <Table>
        <thead>
          <tr>
            {columns.map((column) => (
              <TableHeadCell key={column.header} className={column.className}>
                {column.header}
              </TableHeadCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={keyExtractor(item)} className="hover:bg-[#f8fbfd]">
              {columns.map((column) => (
                <TableCell key={column.header} className={column.className}>
                  {column.cell(item)}
                </TableCell>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
      <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  )
}

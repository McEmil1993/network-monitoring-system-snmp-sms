import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/helpers'

type PaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-[color:var(--color-muted)]">
        Page {page} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
        >
          <ChevronLeftIcon className="size-4" />
          Previous
        </Button>
        <div className="hidden items-center gap-2 sm:flex">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              className={cn(
                'flex size-8 items-center justify-center rounded-sm border text-sm font-medium transition',
                pageNumber === page
                  ? 'border-[#2d6b9e] bg-[color:var(--color-brand-500)] text-white'
                  : 'border-[color:var(--color-line)] bg-white text-[color:var(--color-text)] hover:bg-[color:var(--color-shell)]',
              )}
            >
              {pageNumber}
            </button>
          ))}
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
        >
          Next
          <ChevronRightIcon className="size-4" />
        </Button>
      </div>
    </div>
  )
}

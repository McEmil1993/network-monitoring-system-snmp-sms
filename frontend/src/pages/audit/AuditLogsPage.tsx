import { useEffect, useMemo, useState } from 'react'

import { PageHeader } from '@/components/common/PageHeader'
import { SearchBar } from '@/components/common/SearchBar'
import { Card } from '@/components/ui/Card'
import { Loader } from '@/components/ui/Loader'
import { Pagination } from '@/components/ui/Pagination'
import { Table, TableCell, TableHeadCell } from '@/components/ui/Table'
import { usePagination } from '@/hooks/usePagination'
import { getApiErrorMessage } from '@/services/apiClient'
import { getAuditLogs } from '@/services/monitoringService'
import type { AuditLog } from '@/types/global'
import { USER_PAGE_SIZE, USER_PAGE_SIZE_OPTIONS } from '@/utils/constants'
import { formatDateTime } from '@/utils/formatters'
import { matchesSearch } from '@/utils/helpers'

const categoryOptions = [
  { label: 'All categories', value: '' },
  { label: 'Authentication', value: 'auth' },
  { label: 'Device', value: 'device' },
  { label: 'User', value: 'user' },
  { label: 'Alert', value: 'alert' },
  { label: 'Report', value: 'report' },
  { label: 'Navigation', value: 'navigation' },
  { label: 'Interface', value: 'ui' },
  { label: 'Settings', value: 'settings' },
]

export function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [category, setCategory] = useState('')
  const [searchValue, setSearchValue] = useState('')
  const [pageSize, setPageSize] = useState(USER_PAGE_SIZE)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadLogs(selectedCategory = category) {
    try {
      setLoading(true)
      const response = await getAuditLogs({
        ...(selectedCategory ? { category: selectedCategory } : {}),
        limit: 200,
      })
      setLogs(response)
      setError('')
    } catch (loadError) {
      setError(getApiErrorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadLogs('')
  }, [])

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      if (!searchValue) {
        return true
      }

      return (
        matchesSearch(log.description, searchValue) ||
        matchesSearch(log.username || '', searchValue) ||
        matchesSearch(log.category, searchValue) ||
        matchesSearch(log.action, searchValue) ||
        matchesSearch(log.entityType || '', searchValue) ||
        matchesSearch(log.entityId || '', searchValue)
      )
    })
  }, [logs, searchValue])

  const { currentItems, page, setPage, totalPages } = usePagination(filteredLogs, pageSize)

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Accountability"
        title="Audit Trail"
        description="Track authenticated activity, page visits, button clicks, and administrative changes across the monitoring system."
      />

      <Card className="p-4">
        <div className="grid gap-4 lg:grid-cols-[220px_1fr_140px] lg:items-end">
          <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--color-text-strong)]">
            Category
            <select
              className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm outline-none transition focus:border-[color:var(--color-brand-400)] focus:ring-2 focus:ring-[color:var(--color-brand-100)]"
              value={category}
              onChange={(event) => {
                const nextCategory = event.target.value
                setCategory(nextCategory)
                setPage(1)
                void loadLogs(nextCategory)
              }}
            >
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <SearchBar
            value={searchValue}
            onChange={(value) => {
              setSearchValue(value)
              setPage(1)
            }}
            placeholder="Search by user, action, entity, or description"
          />

          <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--color-text-strong)]">
            Show Entries
            <select
              className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm outline-none transition focus:border-[color:var(--color-brand-400)] focus:ring-2 focus:ring-[color:var(--color-brand-100)]"
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value))
                setPage(1)
              }}
            >
              {USER_PAGE_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Card>

      {error ? <Card className="border-[#d9a0a0] bg-[#fff5f5] p-4 text-sm text-[#8b3838]">{error}</Card> : null}

      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center p-10">
            <Loader />
          </div>
        ) : (
          <div className="space-y-5">
            <Table>
              <thead>
                <tr>
                  <TableHeadCell>Time</TableHeadCell>
                  <TableHeadCell>User</TableHeadCell>
                  <TableHeadCell>Category</TableHeadCell>
                  <TableHeadCell>Action</TableHeadCell>
                  <TableHeadCell>Description</TableHeadCell>
                  <TableHeadCell>Entity</TableHeadCell>
                  <TableHeadCell>Client</TableHeadCell>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((log) => (
                  <tr key={log.id}>
                    <TableCell>{formatDateTime(log.createdAt)}</TableCell>
                    <TableCell>
                      {log.username || 'System'}
                      {log.userId ? <p className="text-xs text-[color:var(--color-muted)]">ID {log.userId}</p> : null}
                    </TableCell>
                    <TableCell className="uppercase tracking-[0.08em]">{log.category}</TableCell>
                    <TableCell className="uppercase tracking-[0.08em]">{log.action}</TableCell>
                    <TableCell className="max-w-[360px]">
                      <p className="whitespace-pre-wrap break-words">{log.description}</p>
                    </TableCell>
                    <TableCell>
                      {log.entityType || 'None'}
                      {log.entityId ? <p className="text-xs text-[color:var(--color-muted)]">{log.entityId}</p> : null}
                    </TableCell>
                    <TableCell className="max-w-[280px]">
                      <p className="text-xs text-[color:var(--color-muted)]">{log.ipAddress || 'No IP recorded'}</p>
                      <p className="mt-1 truncate text-xs text-[color:var(--color-muted)]">
                        {log.userAgent || 'No user agent'}
                      </p>
                    </TableCell>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="px-4 pb-4">
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

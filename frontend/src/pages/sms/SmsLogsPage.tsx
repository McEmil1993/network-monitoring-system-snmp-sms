import { useEffect, useState } from 'react'

import { PageHeader } from '@/components/common/PageHeader'
import { Card } from '@/components/ui/Card'
import { Loader } from '@/components/ui/Loader'
import { Table, TableCell, TableHeadCell } from '@/components/ui/Table'
import { getApiErrorMessage } from '@/services/apiClient'
import { getSmsLogs } from '@/services/monitoringService'
import type { SmsLog } from '@/types/global'
import { formatDateTime } from '@/utils/formatters'

export function SmsLogsPage() {
  const [logs, setLogs] = useState<SmsLog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadLogs() {
      try {
        setLoading(true)
        const response = await getSmsLogs()
        if (!cancelled) {
          setLogs(response)
          setError('')
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(getApiErrorMessage(loadError))
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadLogs()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="SMS Delivery"
        title="SMS Logs"
        description="Audit every outbound notification attempt sent through the mock gateway or a real Android HTTP bridge."
      />

      {error ? <Card className="border-[#d9a0a0] bg-[#fff5f5] p-4 text-sm text-[#8b3838]">{error}</Card> : null}

      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center p-10">
            <Loader />
          </div>
        ) : (
          <Table>
            <thead>
              <tr>
                <TableHeadCell>Recipient</TableHeadCell>
                <TableHeadCell>Provider</TableHeadCell>
                <TableHeadCell>Status</TableHeadCell>
                <TableHeadCell>Message</TableHeadCell>
                <TableHeadCell>Response</TableHeadCell>
                <TableHeadCell>Sent At</TableHeadCell>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <TableCell>{log.recipient}</TableCell>
                  <TableCell>{log.provider}</TableCell>
                  <TableCell className="uppercase tracking-[0.08em]">{log.status}</TableCell>
                  <TableCell className="max-w-[340px]">
                    <p className="break-words whitespace-pre-wrap">{log.message}</p>
                  </TableCell>
                  <TableCell className="max-w-[340px]">
                    <p className="break-words whitespace-pre-wrap text-xs text-[color:var(--color-muted)]">
                      {log.responseBody || 'No response body'}
                    </p>
                  </TableCell>
                  <TableCell>{formatDateTime(log.sentAt)}</TableCell>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </div>
  )
}

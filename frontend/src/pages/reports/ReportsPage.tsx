import { ArrowDownTrayIcon, FunnelIcon } from '@heroicons/react/24/outline'
import { useEffect, useMemo, useState } from 'react'

import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Loader } from '@/components/ui/Loader'
import { Table, TableCell, TableHeadCell } from '@/components/ui/Table'
import { getApiErrorMessage } from '@/services/apiClient'
import { getDevices, getReport } from '@/services/monitoringService'
import type { Device, ReportResult, ReportType } from '@/types/global'
import { formatBandwidth, formatDateTime, formatPercent } from '@/utils/formatters'

const reportOptions: Array<{ label: string; value: ReportType }> = [
  { label: 'Performance', value: 'performance' },
  { label: 'Alert History', value: 'alerts' },
  { label: 'Uptime / Downtime', value: 'uptime' },
]

function getDefaultDateRange() {
  const today = new Date()
  const from = new Date(today)
  from.setDate(from.getDate() - 7)

  return {
    dateFrom: from.toISOString().slice(0, 10),
    dateTo: today.toISOString().slice(0, 10),
  }
}

function escapeCsv(value: unknown) {
  const text = String(value ?? '')
  if (text.includes(',') || text.includes('"') || text.includes('\n')) {
    return `"${text.replaceAll('"', '""')}"`
  }

  return text
}

function downloadCsv(filename: string, headers: string[], rows: Array<Array<unknown>>) {
  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsv).join(','))
    .join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function getReportCount(report: ReportResult | null) {
  return report?.rows.length ?? 0
}

export function ReportsPage() {
  const defaults = useMemo(getDefaultDateRange, [])
  const [reportType, setReportType] = useState<ReportType>('performance')
  const [dateFrom, setDateFrom] = useState(defaults.dateFrom)
  const [dateTo, setDateTo] = useState(defaults.dateTo)
  const [deviceId, setDeviceId] = useState('')
  const [devices, setDevices] = useState<Device[]>([])
  const [report, setReport] = useState<ReportResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadReport() {
    try {
      setLoading(true)
      const response = await getReport({
        type: reportType,
        dateFrom,
        dateTo,
        ...(deviceId ? { deviceId: Number(deviceId) } : {}),
      })
      setReport(response)
      setError('')
    } catch (loadError) {
      setError(getApiErrorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let cancelled = false

    async function loadDevices() {
      try {
        const response = await getDevices()
        if (!cancelled) {
          setDevices(response)
        }
      } catch {
        if (!cancelled) {
          setDevices([])
        }
      }
    }

    void loadDevices()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    void loadReport()
  }, [])

  function exportReport() {
    if (!report) {
      return
    }

    const suffix = `${report.type}_${report.range.dateFrom}_to_${report.range.dateTo}.csv`

    if (report.type === 'performance') {
      downloadCsv(
        `performance_${suffix}`,
        [
          'Device',
          'Samples',
          'Online Samples',
          'Avg CPU',
          'Avg Memory',
          'Avg Inbound',
          'Avg Outbound',
          'Max Inbound',
          'Max Outbound',
          'Latest Sample',
        ],
        report.rows.map((row) => [
          row.deviceName,
          row.sampleCount,
          row.onlineSamples,
          formatPercent(row.avgCpuUsagePercent),
          formatPercent(row.avgMemoryUsagePercent),
          formatBandwidth(row.avgTrafficInBps),
          formatBandwidth(row.avgTrafficOutBps),
          formatBandwidth(row.maxTrafficInBps),
          formatBandwidth(row.maxTrafficOutBps),
          row.latestRecordedAt ? formatDateTime(row.latestRecordedAt) : '',
        ]),
      )
      return
    }

    if (report.type === 'alerts') {
      downloadCsv(
        `alerts_${suffix}`,
        ['Device', 'Rule', 'Severity', 'Title', 'Status', 'Triggered', 'Acknowledged', 'Acknowledged By', 'Resolved'],
        report.rows.map((row) => [
          row.deviceName,
          row.ruleKey,
          row.severity,
          row.title,
          row.status,
          formatDateTime(row.triggeredAt),
          row.acknowledgedAt ? formatDateTime(row.acknowledgedAt) : '',
          row.acknowledgedByName ?? '',
          row.resolvedAt ? formatDateTime(row.resolvedAt) : '',
        ]),
      )
      return
    }

    downloadCsv(
      `uptime_${suffix}`,
      ['Device', 'Samples', 'Online', 'Offline', 'Uptime', 'Downtime', 'Last Status', 'Last Polled'],
      report.rows.map((row) => [
        row.deviceName,
        row.sampleCount,
        row.onlineSamples,
        row.offlineSamples,
        formatPercent(row.uptimePercent),
        formatPercent(row.downtimePercent),
        row.lastStatus,
        row.lastPolledAt ? formatDateTime(row.lastPolledAt) : '',
      ]),
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Historical Analysis"
        title="Reports"
        description="Generate device performance, alert history, and uptime reports from stored monitoring data."
      />

      <Card className="p-4">
        <form
          className="flex flex-col gap-3 xl:flex-row xl:flex-nowrap xl:items-end"
          onSubmit={(event) => {
            event.preventDefault()
            void loadReport()
          }}
        >
          <label className="flex min-w-0 flex-1 flex-col gap-2 text-sm font-medium tracking-[0.02em] text-[color:var(--color-text-strong)] xl:basis-[220px]">
            Report Type
            <select
              className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm text-[color:var(--color-text-strong)] outline-none transition focus:border-[color:var(--color-brand-400)] focus:ring-2 focus:ring-[color:var(--color-brand-100)]"
              value={reportType}
              onChange={(event) => setReportType(event.target.value as ReportType)}
            >
              {reportOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <div className="min-w-0 flex-1 xl:basis-[170px]">
            <Input label="Date From" type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} />
          </div>
          <div className="min-w-0 flex-1 xl:basis-[170px]">
            <Input label="Date To" type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} />
          </div>

          <label className="flex min-w-0 flex-1 flex-col gap-2 text-sm font-medium tracking-[0.02em] text-[color:var(--color-text-strong)] xl:basis-[210px]">
            Device
            <select
              className="h-10 min-w-0 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm text-[color:var(--color-text-strong)] outline-none transition focus:border-[color:var(--color-brand-400)] focus:ring-2 focus:ring-[color:var(--color-brand-100)]"
              value={deviceId}
              onChange={(event) => setDeviceId(event.target.value)}
            >
              <option value="">All devices</option>
              {devices.map((device) => (
                <option key={device.id} value={device.id}>
                  {device.name}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-2 xl:flex xl:flex-none">
            <Button
              type="submit"
              className="h-10 min-w-[118px] rounded-md shadow-sm"
              disabled={loading}
              title="Generate report"
            >
              <FunnelIcon className="size-4" />
              Generate
            </Button>

            <Button
              type="button"
              variant="secondary"
              className="h-10 min-w-[112px] rounded-md shadow-sm"
              onClick={exportReport}
              disabled={!report || loading}
              title="Export CSV"
            >
              <ArrowDownTrayIcon className="size-4" />
              Export
            </Button>
          </div>
        </form>
      </Card>

      {error ? <Card className="border-[#d9a0a0] bg-[#fff5f5] p-4 text-sm text-[#8b3838]">{error}</Card> : null}

      <Card className="overflow-hidden">
        <div className="border-b border-[color:var(--color-line)] bg-[#f7f9fb] px-5 py-4">
          <p className="font-semibold text-[color:var(--color-text-strong)]">
            {reportOptions.find((option) => option.value === reportType)?.label} Report
          </p>
          <p className="mt-1 text-sm text-[color:var(--color-muted)]">
            {getReportCount(report)} rows from {dateFrom} to {dateTo}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-10">
            <Loader />
          </div>
        ) : null}

        {!loading && report?.type === 'performance' ? (
          <Table>
            <thead>
              <tr>
                <TableHeadCell>Device</TableHeadCell>
                <TableHeadCell>Samples</TableHeadCell>
                <TableHeadCell>CPU</TableHeadCell>
                <TableHeadCell>Memory</TableHeadCell>
                <TableHeadCell>Avg Traffic</TableHeadCell>
                <TableHeadCell>Peak Traffic</TableHeadCell>
                <TableHeadCell>Latest</TableHeadCell>
              </tr>
            </thead>
            <tbody>
              {report.rows.map((row) => (
                <tr key={row.deviceId}>
                  <TableCell>{row.deviceName}</TableCell>
                  <TableCell>
                    {row.sampleCount} total
                    <p className="text-xs text-[color:var(--color-muted)]">{row.onlineSamples} online</p>
                  </TableCell>
                  <TableCell>{formatPercent(row.avgCpuUsagePercent)}</TableCell>
                  <TableCell>{formatPercent(row.avgMemoryUsagePercent)}</TableCell>
                  <TableCell>
                    IN {formatBandwidth(row.avgTrafficInBps)}
                    <p className="text-xs text-[color:var(--color-muted)]">OUT {formatBandwidth(row.avgTrafficOutBps)}</p>
                  </TableCell>
                  <TableCell>
                    IN {formatBandwidth(row.maxTrafficInBps)}
                    <p className="text-xs text-[color:var(--color-muted)]">OUT {formatBandwidth(row.maxTrafficOutBps)}</p>
                  </TableCell>
                  <TableCell>{row.latestRecordedAt ? formatDateTime(row.latestRecordedAt) : 'No sample'}</TableCell>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : null}

        {!loading && report?.type === 'alerts' ? (
          <Table>
            <thead>
              <tr>
                <TableHeadCell>Alert</TableHeadCell>
                <TableHeadCell>Device</TableHeadCell>
                <TableHeadCell>Severity</TableHeadCell>
                <TableHeadCell>Status</TableHeadCell>
                <TableHeadCell>Triggered</TableHeadCell>
                <TableHeadCell>Acknowledged</TableHeadCell>
                <TableHeadCell>Resolved</TableHeadCell>
              </tr>
            </thead>
            <tbody>
              {report.rows.map((row) => (
                <tr key={row.id}>
                  <TableCell>
                    {row.title}
                    <p className="text-xs uppercase tracking-[0.08em] text-[color:var(--color-muted)]">{row.ruleKey}</p>
                  </TableCell>
                  <TableCell>{row.deviceName}</TableCell>
                  <TableCell className="uppercase tracking-[0.08em]">{row.severity}</TableCell>
                  <TableCell className="uppercase tracking-[0.08em]">{row.status}</TableCell>
                  <TableCell>{formatDateTime(row.triggeredAt)}</TableCell>
                  <TableCell>
                    {row.acknowledgedAt ? formatDateTime(row.acknowledgedAt) : 'Pending'}
                    {row.acknowledgedByName ? (
                      <p className="text-xs text-[color:var(--color-muted)]">{row.acknowledgedByName}</p>
                    ) : null}
                  </TableCell>
                  <TableCell>{row.resolvedAt ? formatDateTime(row.resolvedAt) : 'Pending'}</TableCell>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : null}

        {!loading && report?.type === 'uptime' ? (
          <Table>
            <thead>
              <tr>
                <TableHeadCell>Device</TableHeadCell>
                <TableHeadCell>Uptime</TableHeadCell>
                <TableHeadCell>Downtime</TableHeadCell>
                <TableHeadCell>Samples</TableHeadCell>
                <TableHeadCell>Last Status</TableHeadCell>
                <TableHeadCell>Last Polled</TableHeadCell>
              </tr>
            </thead>
            <tbody>
              {report.rows.map((row) => (
                <tr key={row.deviceId}>
                  <TableCell>{row.deviceName}</TableCell>
                  <TableCell>{formatPercent(row.uptimePercent)}</TableCell>
                  <TableCell>{formatPercent(row.downtimePercent)}</TableCell>
                  <TableCell>
                    {row.sampleCount} total
                    <p className="text-xs text-[color:var(--color-muted)]">
                      {row.onlineSamples} online / {row.offlineSamples} offline
                    </p>
                  </TableCell>
                  <TableCell className="uppercase tracking-[0.08em]">{row.lastStatus}</TableCell>
                  <TableCell>{row.lastPolledAt ? formatDateTime(row.lastPolledAt) : 'Not polled'}</TableCell>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : null}
      </Card>
    </div>
  )
}

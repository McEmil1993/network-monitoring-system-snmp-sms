import { useEffect, useMemo, useState } from 'react'

import { Box } from '@/components/ui/Box'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { SeverityBadge } from '@/components/monitoring/SeverityBadge'
import { StatusBadge } from '@/components/monitoring/StatusBadge'
import { AlertsTable } from '@/features/alerts/components/AlertsTable'
import { AlertsToolbar } from '@/features/alerts/components/AlertsToolbar'
import type { AlertSeverityFilter, AlertStatusFilter } from '@/features/alerts/types'
import { usePagination } from '@/hooks/usePagination'
import { useModal } from '@/hooks/useModal'
import { getApiErrorMessage } from '@/services/apiClient'
import { acknowledgeAlert, getAlertDetails, getAlerts, resolveAlert } from '@/services/monitoringService'
import type { Alert, AlertDetail } from '@/types/global'
import { USER_PAGE_SIZE } from '@/utils/constants'
import { formatBandwidth, formatDateTime, formatPercent, formatUptime } from '@/utils/formatters'
import { matchesSearch } from '@/utils/helpers'

const likelihoodToneMap = {
  low: 'success',
  monitor: 'warning',
  elevated: 'danger',
  unknown: 'neutral',
} as const

export function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchValue, setSearchValue] = useState('')
  const [statusFilter, setStatusFilter] = useState<AlertStatusFilter>('all')
  const [severityFilter, setSeverityFilter] = useState<AlertSeverityFilter>('all')
  const [pageSize, setPageSize] = useState(USER_PAGE_SIZE)
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null)
  const [alertDetail, setAlertDetail] = useState<AlertDetail | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')
  const [acknowledgingId, setAcknowledgingId] = useState<number | null>(null)
  const [resolvingId, setResolvingId] = useState<number | null>(null)
  const detailModal = useModal()

  async function loadAlerts() {
    try {
      setLoading(true)
      const response = await getAlerts(statusFilter === 'all' ? undefined : statusFilter)
      setAlerts(response)
      setError('')
    } catch (loadError) {
      setError(getApiErrorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadAlerts()
  }, [statusFilter])

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      const matchesQuery =
        !searchValue ||
        matchesSearch(alert.title, searchValue) ||
        matchesSearch(alert.message, searchValue) ||
        matchesSearch(alert.deviceName, searchValue) ||
        matchesSearch(alert.ruleKey, searchValue)

      const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter
      return matchesQuery && matchesSeverity
    })
  }, [alerts, searchValue, severityFilter])

  const { currentItems, page, setPage, totalPages } = usePagination(filteredAlerts, pageSize)

  async function openAlertDetails(alert: Alert) {
    setSelectedAlert(alert)
    setAlertDetail(null)
    setDetailError('')
    setDetailLoading(true)
    detailModal.open()

    try {
      const response = await getAlertDetails(alert.id)
      setAlertDetail(response)
    } catch (loadError) {
      setDetailError(getApiErrorMessage(loadError))
    } finally {
      setDetailLoading(false)
    }
  }

  async function handleResolve(alertId: number) {
    try {
      setResolvingId(alertId)
      await resolveAlert(alertId)
      if (alertDetail?.alert.id === alertId) {
        const response = await getAlertDetails(alertId)
        setAlertDetail(response)
      }
      await loadAlerts()
      setError('')
    } catch (resolveError) {
      setDetailError(getApiErrorMessage(resolveError))
      setError(getApiErrorMessage(resolveError))
    } finally {
      setResolvingId(null)
    }
  }

  async function handleAcknowledge(alertId: number) {
    try {
      setAcknowledgingId(alertId)
      await acknowledgeAlert(alertId)
      if (alertDetail?.alert.id === alertId) {
        const response = await getAlertDetails(alertId)
        setAlertDetail(response)
      }
      await loadAlerts()
      setError('')
      setDetailError('')
    } catch (acknowledgeError) {
      setDetailError(getApiErrorMessage(acknowledgeError))
      setError(getApiErrorMessage(acknowledgeError))
    } finally {
      setAcknowledgingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <Box
        title=""
        action={
          <AlertsToolbar
            searchValue={searchValue}
            statusFilter={statusFilter}
            severityFilter={severityFilter}
            pageSize={pageSize}
            onSearchChange={(value) => {
              setSearchValue(value)
              setPage(1)
            }}
            onStatusFilterChange={(value) => {
              setStatusFilter(value)
              setPage(1)
            }}
            onSeverityFilterChange={(value) => {
              setSeverityFilter(value)
              setPage(1)
            }}
            onPageSizeChange={(value) => {
              setPageSize(value)
              setPage(1)
            }}
          />
        }
      >
        <AlertsTable
          alerts={currentItems}
          loading={loading}
          error={error}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onViewAlert={(alert) => {
            void openAlertDetails(alert)
          }}
        />
      </Box>

      <Modal
        open={detailModal.value}
        onClose={() => {
          if (!detailLoading && resolvingId === null && acknowledgingId === null) {
            detailModal.close()
          }
        }}
        title={selectedAlert ? selectedAlert.title : 'Alert details'}
        description="Review the latest alert evidence and device context before marking the incident as resolved."
        footer={
          <>
            <Button
              variant="secondary"
              onClick={detailModal.close}
              disabled={detailLoading || resolvingId !== null || acknowledgingId !== null}
            >
              Close
            </Button>
            {alertDetail?.alert.status === 'open' ? (
              <Button
                variant="secondary"
                onClick={() => {
                  void handleAcknowledge(alertDetail.alert.id)
                }}
                disabled={detailLoading || acknowledgingId === alertDetail.alert.id || resolvingId !== null}
              >
                {acknowledgingId === alertDetail.alert.id ? 'Acknowledging...' : 'Acknowledge'}
              </Button>
            ) : null}
            {alertDetail?.alert.status === 'open' || alertDetail?.alert.status === 'acknowledged' ? (
              <Button
                variant="danger"
                onClick={() => {
                  void handleResolve(alertDetail.alert.id)
                }}
                disabled={detailLoading || resolvingId === alertDetail.alert.id || acknowledgingId !== null}
              >
                {resolvingId === alertDetail.alert.id ? 'Resolving...' : 'Mark solved'}
              </Button>
            ) : null}
          </>
        }
      >
        {detailLoading ? <p className="text-sm text-[color:var(--color-muted)]">Loading alert details...</p> : null}

        {!detailLoading && detailError ? <p className="text-sm text-[#bf4a4a]">{detailError}</p> : null}

        {!detailLoading && !detailError && alertDetail ? (
          <div className="space-y-5">
            <section className="grid gap-4 rounded-md border border-[color:var(--color-line)] bg-[#fbfcfd] p-4 md:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                  Alert summary
                </p>
                <p className="font-medium text-[color:var(--color-text-strong)]">{alertDetail.alert.message}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <SeverityBadge severity={alertDetail.alert.severity} />
                  <Badge tone={likelihoodToneMap[alertDetail.analysis.attackLikelihood]}>
                    {alertDetail.analysis.attackLikelihood}
                  </Badge>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Device</p>
                  <p className="mt-1 font-medium text-[color:var(--color-text-strong)]">{alertDetail.device.name}</p>
                  <p className="text-sm text-[color:var(--color-muted)]">
                    {alertDetail.device.ipAddress}:{alertDetail.device.port}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Profile</p>
                  <p className="mt-1 font-medium text-[color:var(--color-text-strong)]">{alertDetail.device.profile}</p>
                  <p className="text-sm text-[color:var(--color-muted)]">SNMP {alertDetail.device.snmpVersion}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Triggered</p>
                  <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                    {formatDateTime(alertDetail.alert.triggeredAt)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Acknowledged</p>
                  <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                    {alertDetail.alert.acknowledgedAt
                      ? `${formatDateTime(alertDetail.alert.acknowledgedAt)}${alertDetail.alert.acknowledgedByName ? ` by ${alertDetail.alert.acknowledgedByName}` : ''}`
                      : 'Not acknowledged'}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Status</p>
                  <div className="mt-1">
                    <StatusBadge status={alertDetail.device.lastStatus} />
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-2">
              <div className="rounded-md border border-[color:var(--color-line)] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                  Investigation notes
                </p>
                <div className="mt-3 space-y-3 text-sm text-[color:var(--color-text)]">
                  <p>
                    <span className="font-semibold text-[color:var(--color-text-strong)]">Why it triggered:</span>{' '}
                    {alertDetail.analysis.summary}
                  </p>
                  <p>
                    <span className="font-semibold text-[color:var(--color-text-strong)]">Likely cause:</span>{' '}
                    {alertDetail.analysis.likelyCause}
                  </p>
                  <p>
                    <span className="font-semibold text-[color:var(--color-text-strong)]">Can this confirm a hacker?</span>{' '}
                    {alertDetail.analysis.sourceVisibility}
                  </p>
                  <p>
                    <span className="font-semibold text-[color:var(--color-text-strong)]">Recommended next step:</span>{' '}
                    {alertDetail.analysis.recommendedAction}
                  </p>
                </div>
              </div>

              <div className="rounded-md border border-[color:var(--color-line)] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                  Latest telemetry
                </p>
                {alertDetail.latestMetric ? (
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">System</p>
                      <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                        {alertDetail.latestMetric.systemName || 'Unavailable'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Recorded</p>
                      <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                        {formatDateTime(alertDetail.latestMetric.recordedAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Inbound</p>
                      <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                        {formatBandwidth(alertDetail.latestMetric.trafficInBps)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Outbound</p>
                      <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                        {formatBandwidth(alertDetail.latestMetric.trafficOutBps)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">CPU</p>
                      <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                        {formatPercent(alertDetail.latestMetric.cpuUsagePercent)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Memory</p>
                      <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                        {formatPercent(alertDetail.latestMetric.memoryUsagePercent)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Uptime</p>
                      <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                        {formatUptime(alertDetail.latestMetric.uptimeSeconds)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Threshold</p>
                      <p className="mt-1 text-sm text-[color:var(--color-text-strong)]">
                        {alertDetail.rule.thresholdValue !== null
                          ? formatBandwidth(alertDetail.rule.thresholdValue)
                          : 'Not configured'}
                      </p>
                    </div>
                    {alertDetail.latestMetric.errorMessage ? (
                      <div className="sm:col-span-2">
                        <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Error</p>
                        <p className="mt-1 text-sm text-[#bf4a4a]">{alertDetail.latestMetric.errorMessage}</p>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-[color:var(--color-muted)]">No metric samples are available for this alert yet.</p>
                )}
              </div>
            </section>

            <section className="rounded-md border border-[color:var(--color-line)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                  Recent device metrics
                </p>
                <p className="text-xs text-[color:var(--color-muted)]">
                  Source traffic attribution requires packet capture or flow logs outside SNMP counters.
                </p>
              </div>

              <div className="mt-3 overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b border-[color:var(--color-line)] text-left text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                      <th className="pb-2 pr-4">Time</th>
                      <th className="pb-2 pr-4">Status</th>
                      <th className="pb-2 pr-4">Inbound</th>
                      <th className="pb-2 pr-4">Outbound</th>
                      <th className="pb-2 pr-4">CPU</th>
                      <th className="pb-2 pr-4">Memory</th>
                      <th className="pb-2 pr-4">Uptime</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alertDetail.recentMetrics.map((metric) => (
                      <tr key={metric.recordedAt} className="border-b border-[color:var(--color-line)] last:border-b-0">
                        <td className="py-2 pr-4 text-[color:var(--color-text-strong)]">{formatDateTime(metric.recordedAt)}</td>
                        <td className="py-2 pr-4">
                          <StatusBadge status={metric.status} />
                        </td>
                        <td className="py-2 pr-4 text-[color:var(--color-text-strong)]">
                          {formatBandwidth(metric.trafficInBps)}
                        </td>
                        <td className="py-2 pr-4 text-[color:var(--color-text-strong)]">
                          {formatBandwidth(metric.trafficOutBps)}
                        </td>
                        <td className="py-2 pr-4 text-[color:var(--color-text-strong)]">
                          {formatPercent(metric.cpuUsagePercent)}
                        </td>
                        <td className="py-2 pr-4 text-[color:var(--color-text-strong)]">
                          {formatPercent(metric.memoryUsagePercent)}
                        </td>
                        <td className="py-2 pr-4 text-[color:var(--color-text-strong)]">
                          {formatUptime(metric.uptimeSeconds)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}

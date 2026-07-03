import {
  BellAlertIcon,
  ChatBubbleLeftRightIcon,
  CpuChipIcon,
  SignalIcon,
} from '@heroicons/react/24/outline'
import { useEffect, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { PageHeader } from '@/components/common/PageHeader'
import { SeverityBadge } from '@/components/monitoring/SeverityBadge'
import { StatusBadge } from '@/components/monitoring/StatusBadge'
import { Box } from '@/components/ui/Box'
import { Card } from '@/components/ui/Card'
import { Loader } from '@/components/ui/Loader'
import { getApiErrorMessage } from '@/services/apiClient'
import { getDashboardSummary } from '@/services/monitoringService'
import { connectSocket, disconnectSocket, socketClient } from '@/services/socketClient'
import type { DashboardSummary } from '@/types/global'
import { formatBandwidth, formatDateTime, formatPercent, formatUptime } from '@/utils/formatters'

const statCards = [
  {
    key: 'totalDevices',
    label: 'Total Devices',
    icon: CpuChipIcon,
    tone: 'bg-[color:var(--color-brand-50)] text-[color:var(--color-brand-600)]',
  },
  {
    key: 'onlineDevices',
    label: 'Online Devices',
    icon: SignalIcon,
    tone: 'bg-[#ecfbf4] text-[#138a63]',
  },
  {
    key: 'openAlerts',
    label: 'Open Alerts',
    icon: BellAlertIcon,
    tone: 'bg-[#fff6e8] text-[#c87922]',
  },
  {
    key: 'smsSent',
    label: 'SMS Logs',
    icon: ChatBubbleLeftRightIcon,
    tone: 'bg-[#feeeee] text-[#bf4a4a]',
  },
] as const

export function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadSummary() {
      try {
        setLoading(true)
        const response = await getDashboardSummary()
        if (!cancelled) {
          setSummary(response)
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

    void loadSummary()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    function handleDashboardUpdate(payload: DashboardSummary) {
      setSummary(payload)
      setLoading(false)
      setError('')
    }

    function handleConnectError(connectionError: Error) {
      console.warn('Dashboard live updates unavailable', connectionError)
    }

    connectSocket()
    socketClient.on('dashboard:update', handleDashboardUpdate)
    socketClient.on('connect_error', handleConnectError)

    return () => {
      socketClient.off('dashboard:update', handleDashboardUpdate)
      socketClient.off('connect_error', handleConnectError)
      disconnectSocket()
    }
  }, [])

  const resourceSeries = summary
    ? Array.from(new Set([...summary.cpuSeries, ...summary.memorySeries].map((point) => point.timestamp)))
        .sort()
        .map((timestamp) => ({
          timestamp,
          cpuUsagePercent:
            summary.cpuSeries.find((point) => point.timestamp === timestamp)?.cpuUsagePercent ?? null,
          memoryUsagePercent:
            summary.memorySeries.find((point) => point.timestamp === timestamp)?.memoryUsagePercent ?? null,
        }))
    : []

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations Overview"
        title="Dashboard"
        description="Live monitoring summary from MariaDB-backed device metrics, alert history, and SMS delivery logs."
      />

      {loading ? (
        <Card className="flex items-center justify-center p-10">
          <Loader />
        </Card>
      ) : null}

      {!loading && error ? (
        <Card className="border-[#d9a0a0] bg-[#fff5f5] p-5 text-sm text-[#8b3838]">{error}</Card>
      ) : null}

      {!loading && !error && summary ? (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {statCards.map((item) => {
              const Icon = item.icon
              const value = summary.stats[item.key]

              return (
                <Card key={item.key} className="p-5">
                  <div className="flex items-start justify-between gap-4 border-b border-[color:var(--color-line)] pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                        {item.label}
                      </p>
                      <p className="mt-3 font-display text-3xl font-semibold text-[color:var(--color-text-strong)]">
                        {value}
                      </p>
                    </div>
                    <span className={`flex size-10 items-center justify-center rounded-md ${item.tone}`}>
                      <Icon className="size-5" />
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[color:var(--color-muted)]">
                    {item.key === 'onlineDevices'
                      ? `${summary.stats.offlineDevices} devices currently offline`
                      : item.key === 'openAlerts'
                        ? 'Alerts waiting for intervention or auto-recovery'
                        : item.key === 'smsSent'
                          ? 'Accepted and failed SMS attempts stored in logs'
                          : 'Configured devices across SNMP profiles'}
                  </p>
                </Card>
              )
            })}
          </section>

          <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
            <Box
              title="Traffic Trend"
              description="Inbound and outbound traffic aggregated across the latest polling cycles."
            >
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={summary.trafficSeries}>
                    <CartesianGrid stroke="#d9e1ea" strokeDasharray="3 3" />
                    <XAxis
                      dataKey="timestamp"
                      tickFormatter={(value: string) =>
                        new Date(value).toLocaleTimeString('en-PH', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      }
                      tick={{ fill: '#617181', fontSize: 12 }}
                    />
                    <YAxis tick={{ fill: '#617181', fontSize: 12 }} />
                    <Tooltip
                      formatter={(value) => formatBandwidth(Number(value ?? 0))}
                      labelFormatter={(value) => formatDateTime(String(value))}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="inboundBps"
                      name="Inbound"
                      stroke="#3481c2"
                      strokeWidth={3}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="outboundBps"
                      name="Outbound"
                      stroke="#138a63"
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Box>

            <Box title="Device Uptime" description="Latest uptime sample per monitored endpoint.">
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={summary.uptimeSeries}>
                    <CartesianGrid stroke="#d9e1ea" strokeDasharray="3 3" />
                    <XAxis dataKey="deviceName" tick={{ fill: '#617181', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#617181', fontSize: 12 }} />
                    <Tooltip
                      formatter={(value) => formatUptime(Number(value ?? 0))}
                      labelFormatter={(value) => String(value)}
                    />
                    <Bar dataKey="uptimeSeconds" name="Uptime" fill="#3481c2" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Box>
          </div>

          <Box title="Resource Trend" description="Average CPU and memory usage across devices that report HOST-RESOURCES-MIB counters.">
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={resourceSeries}>
                  <CartesianGrid stroke="#d9e1ea" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="timestamp"
                    tickFormatter={(value: string) =>
                      new Date(value).toLocaleTimeString('en-PH', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    }
                    tick={{ fill: '#617181', fontSize: 12 }}
                  />
                  <YAxis domain={[0, 100]} tick={{ fill: '#617181', fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => formatPercent(Number(value ?? 0))}
                    labelFormatter={(value) => formatDateTime(String(value))}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="cpuUsagePercent"
                    name="CPU"
                    stroke="#c87922"
                    strokeWidth={3}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="memoryUsagePercent"
                    name="Memory"
                    stroke="#8a63d2"
                    strokeWidth={3}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Box>

          <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
            <Box title="Device Snapshot" description="Latest status and traffic reading for each registered endpoint.">
              <div className="space-y-3">
                {summary.deviceStatus.map((device) => (
                  <article
                    key={device.id}
                    className="grid gap-3 rounded-md border border-[color:var(--color-line)] bg-[#fbfcfd] p-4 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.8fr_0.8fr_0.8fr]"
                  >
                    <div>
                      <p className="font-semibold text-[color:var(--color-text-strong)]">{device.name}</p>
                      <p className="mt-1 text-sm text-[color:var(--color-muted)]">{device.profile}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Status</p>
                      <div className="mt-2">
                        <StatusBadge status={device.lastStatus} />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">CPU</p>
                      <p className="mt-2 text-sm font-medium text-[color:var(--color-text-strong)]">
                        {formatPercent(device.cpuUsagePercent)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Memory</p>
                      <p className="mt-2 text-sm font-medium text-[color:var(--color-text-strong)]">
                        {formatPercent(device.memoryUsagePercent)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Inbound</p>
                      <p className="mt-2 text-sm font-medium text-[color:var(--color-text-strong)]">
                        {formatBandwidth(device.trafficInBps)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">Outbound</p>
                      <p className="mt-2 text-sm font-medium text-[color:var(--color-text-strong)]">
                        {formatBandwidth(device.trafficOutBps)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Box>

            <div className="space-y-6">
              <Box title="Recent Alerts" description="Most recent triggered or resolved alerts.">
                <div className="space-y-3">
                  {summary.recentAlerts.length === 0 ? (
                    <p className="text-sm text-[color:var(--color-muted)]">No alerts recorded yet.</p>
                  ) : (
                    summary.recentAlerts.map((alert) => (
                      <article key={alert.id} className="rounded-md border border-[color:var(--color-line)] bg-[#fbfcfd] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="font-semibold text-[color:var(--color-text-strong)]">{alert.title}</p>
                          <SeverityBadge severity={alert.severity} />
                        </div>
                        <p className="mt-2 text-sm text-[color:var(--color-text)]">{alert.message}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                          {alert.deviceName} • {formatDateTime(alert.triggeredAt)}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              </Box>

              <Box title="Recent SMS" description="Latest SMS delivery attempts for alert notifications.">
                <div className="space-y-3">
                  {summary.recentSmsLogs.length === 0 ? (
                    <p className="text-sm text-[color:var(--color-muted)]">No SMS activity recorded yet.</p>
                  ) : (
                    summary.recentSmsLogs.map((log) => (
                      <article key={log.id} className="rounded-md border border-[color:var(--color-line)] bg-[#fbfcfd] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-semibold text-[color:var(--color-text-strong)]">{log.recipient}</p>
                          <span className="text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]">
                            {log.status}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-[color:var(--color-muted)]">
                          {log.provider} • {formatDateTime(log.sentAt)}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              </Box>
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}

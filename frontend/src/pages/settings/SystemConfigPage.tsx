import { useEffect, useState } from 'react'

import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Loader } from '@/components/ui/Loader'
import { getApiErrorMessage } from '@/services/apiClient'
import { getSystemConfig, updateSystemConfig } from '@/services/monitoringService'
import type { SystemConfig } from '@/types/global'

const emptyConfig: SystemConfig = {
  pollingIntervalSeconds: 5,
  cpuThresholdPercent: 85,
  memoryThresholdPercent: 85,
  trafficThresholdBps: 1000000,
  alertCooldownSeconds: 300,
  deviceMetricsRetentionDays: 7,
  smsProvider: 'mock',
  smsApiUrl: 'http://sms-gateway-mock:8090/api/messages',
  smsRecipients: '+639170000000,+639180000000',
  smsIprogsmsApiToken: '',
  smsIprogsmsProvider: 0,
}

const IPROGSMS_API_URL = 'https://www.iprogsms.com/api/v1/sms_messages'

export function SystemConfigPage() {
  const [config, setConfig] = useState<SystemConfig>(emptyConfig)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadConfig() {
      try {
        setLoading(true)
        const response = await getSystemConfig()
        if (!cancelled) {
          setConfig(response)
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

    void loadConfig()

    return () => {
      cancelled = true
    }
  }, [])

  function updateField<K extends keyof SystemConfig>(key: K, value: SystemConfig[K]) {
    setConfig((current) => ({ ...current, [key]: value }))
    setSuccessMessage('')
  }

  function updateSmsProvider(provider: SystemConfig['smsProvider']) {
    setConfig((current) => ({
      ...current,
      smsProvider: provider,
      smsApiUrl:
        provider === 'iprogsms' && current.smsApiUrl === emptyConfig.smsApiUrl
          ? IPROGSMS_API_URL
          : current.smsApiUrl,
    }))
    setSuccessMessage('')
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      setSaving(true)
      const response = await updateSystemConfig(config)
      setConfig(response)
      setError('')
      setSuccessMessage('System configuration saved.')
    } catch (saveError) {
      setError(getApiErrorMessage(saveError))
      setSuccessMessage('')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="System Preferences"
        title="System Configuration"
        description="Manage runtime settings used by the backend, alert engine, SMS gateway, and Python SNMP poller."
      />

      {loading ? (
        <Card className="flex items-center justify-center p-10">
          <Loader />
        </Card>
      ) : (
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error ? <Card className="border-[#d9a0a0] bg-[#fff5f5] p-4 text-sm text-[#8b3838]">{error}</Card> : null}
          {successMessage ? (
            <Card className="border-[#9bd4b8] bg-[#f0fbf5] p-4 text-sm text-[#1f6f4a]">{successMessage}</Card>
          ) : null}

          <Card className="p-5">
            <div className="border-b border-[color:var(--color-line)] pb-4">
              <h2 className="font-display text-base font-semibold text-[color:var(--color-text-strong)]">
                Monitoring Runtime
              </h2>
              <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                These values are read by the Python poller and backend cleanup cycle.
              </p>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <Input
                label="Polling Interval Seconds"
                type="number"
                min={5}
                value={config.pollingIntervalSeconds}
                onChange={(event) => updateField('pollingIntervalSeconds', Number(event.target.value))}
              />
              <Input
                label="Metrics Retention Days"
                type="number"
                min={1}
                value={config.deviceMetricsRetentionDays}
                onChange={(event) => updateField('deviceMetricsRetentionDays', Number(event.target.value))}
              />
              <Input
                label="Alert Cooldown Seconds"
                type="number"
                min={1}
                value={config.alertCooldownSeconds}
                onChange={(event) => updateField('alertCooldownSeconds', Number(event.target.value))}
              />
            </div>
          </Card>

          <Card className="p-5">
            <div className="border-b border-[color:var(--color-line)] pb-4">
              <h2 className="font-display text-base font-semibold text-[color:var(--color-text-strong)]">
                Alert Thresholds
              </h2>
              <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                Saving these values updates the active alert rules used by the alert engine.
              </p>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <Input
                label="CPU Threshold Percent"
                type="number"
                min={1}
                max={100}
                value={config.cpuThresholdPercent}
                onChange={(event) => updateField('cpuThresholdPercent', Number(event.target.value))}
              />
              <Input
                label="Memory Threshold Percent"
                type="number"
                min={1}
                max={100}
                value={config.memoryThresholdPercent}
                onChange={(event) => updateField('memoryThresholdPercent', Number(event.target.value))}
              />
              <Input
                label="Traffic Threshold Bps"
                type="number"
                min={1}
                value={config.trafficThresholdBps}
                onChange={(event) => updateField('trafficThresholdBps', Number(event.target.value))}
              />
            </div>
          </Card>

          <Card className="p-5">
            <div className="border-b border-[color:var(--color-line)] pb-4">
              <h2 className="font-display text-base font-semibold text-[color:var(--color-text-strong)]">
                SMS Gateway
              </h2>
              <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                These settings are read when alert SMS notifications are sent.
              </p>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--color-text-strong)]">
                SMS Provider
                <select
                  className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm outline-none transition focus:border-[color:var(--color-brand-400)] focus:ring-2 focus:ring-[color:var(--color-brand-100)]"
                  value={config.smsProvider}
                  onChange={(event) => updateSmsProvider(event.target.value as SystemConfig['smsProvider'])}
                >
                  <option value="mock">Mock Gateway</option>
                  <option value="iprogsms">iProgSMS</option>
                </select>
              </label>
              <Input
                label="SMS API URL"
                value={config.smsApiUrl}
                onChange={(event) => updateField('smsApiUrl', event.target.value)}
                hint="For iProgSMS, use https://www.iprogsms.com/api/v1/sms_messages"
              />
              <Input
                label="Fallback SMS Recipients"
                value={config.smsRecipients}
                onChange={(event) => updateField('smsRecipients', event.target.value)}
                hint="Comma-separated phone numbers."
              />
              <Input
                label="iProgSMS API Token"
                type="password"
                value={config.smsIprogsmsApiToken}
                onChange={(event) => updateField('smsIprogsmsApiToken', event.target.value)}
              />
              <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--color-text-strong)]">
                iProgSMS Provider Route
                <select
                  className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm outline-none transition focus:border-[color:var(--color-brand-400)] focus:ring-2 focus:ring-[color:var(--color-brand-100)]"
                  value={config.smsIprogsmsProvider}
                  onChange={(event) => updateField('smsIprogsmsProvider', Number(event.target.value))}
                >
                  <option value={0}>0 - Default</option>
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                </select>
              </label>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Configuration'}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}

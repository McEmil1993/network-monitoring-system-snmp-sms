import { useEffect, useMemo, useState } from 'react'

import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { Button } from '@/components/ui/Button'
import { Box } from '@/components/ui/Box'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { DevicesTable } from '@/features/devices/components/DevicesTable'
import { DevicesToolbar } from '@/features/devices/components/DevicesToolbar'
import type { DeviceActivityFilter, DeviceProfileFilter } from '@/features/devices/types'
import { usePagination } from '@/hooks/usePagination'
import { getApiErrorMessage } from '@/services/apiClient'
import { connectSocket, disconnectSocket, socketClient } from '@/services/socketClient'
import {
  createDevice,
  deleteDevice,
  getDevices,
  testSnmpConnectivity,
  updateDevice,
} from '@/services/monitoringService'
import type { Device, DevicePayload, SnmpTestResult } from '@/types/global'
import { DEVICE_TYPE_OPTIONS, PROFILE_OPTIONS, USER_PAGE_SIZE } from '@/utils/constants'
import { matchesSearch } from '@/utils/helpers'

function getProfileDefaults(profile: DevicePayload['profile']) {
  if (profile === 'docker_snmp') {
    return {
      deviceType: 'virtual' as const,
      vendor: 'net-snmp',
      preferredInterface: 'eth0',
    }
  }

  if (profile === 'mikrotik') {
    return {
      deviceType: 'router' as const,
      vendor: 'MikroTik',
      preferredInterface: 'ether1',
    }
  }

  return {
    deviceType: 'router' as const,
    vendor: 'Generic',
    preferredInterface: '',
  }
}

const initialFormState: DevicePayload = {
  name: '',
  ipAddress: '',
  port: 161,
  snmpVersion: '2c',
  community: 'public',
  profile: 'docker_snmp',
  ...getProfileDefaults('docker_snmp'),
  isActive: true,
}

export function DevicesPage() {
  const [searchValue, setSearchValue] = useState('')
  const [profileFilter, setProfileFilter] = useState<DeviceProfileFilter>('all')
  const [activityFilter, setActivityFilter] = useState<DeviceActivityFilter>('all')
  const [pageSize, setPageSize] = useState(USER_PAGE_SIZE)
  const [devices, setDevices] = useState<Device[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [formState, setFormState] = useState<DevicePayload>(initialFormState)
  const [editingDevice, setEditingDevice] = useState<Device | null>(null)
  const [deviceToDelete, setDeviceToDelete] = useState<Device | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [testingSnmp, setTestingSnmp] = useState(false)
  const [snmpTestResult, setSnmpTestResult] = useState<SnmpTestResult | null>(null)

  async function loadDevices() {
    try {
      setLoading(true)
      const response = await getDevices()
      setDevices(response)
      setError('')
    } catch (loadError) {
      setError(getApiErrorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadDevices()
  }, [])

  useEffect(() => {
    function handleDevicesUpdate(payload: Device[]) {
      setDevices(payload)
      setLoading(false)
      setError('')
    }

    function handleConnectError(connectionError: Error) {
      console.warn('Device live updates unavailable', connectionError)
    }

    connectSocket()
    socketClient.on('devices:update', handleDevicesUpdate)
    socketClient.on('connect_error', handleConnectError)

    return () => {
      socketClient.off('devices:update', handleDevicesUpdate)
      socketClient.off('connect_error', handleConnectError)
      disconnectSocket()
    }
  }, [])

  const filteredDevices = useMemo(() => {
    return devices.filter((device) => {
      const matchesQuery =
        !searchValue ||
        matchesSearch(device.name, searchValue) ||
        matchesSearch(device.ipAddress, searchValue) ||
        matchesSearch(device.profile, searchValue) ||
        matchesSearch(device.systemName || '', searchValue) ||
        matchesSearch(device.deviceType, searchValue) ||
        matchesSearch(device.vendor || '', searchValue) ||
        matchesSearch(device.preferredInterface || '', searchValue)

      const matchesProfile = profileFilter === 'all' || device.profile === profileFilter
      const matchesActivity =
        activityFilter === 'all' ||
        (activityFilter === 'active' ? device.isActive : !device.isActive)

      return matchesQuery && matchesProfile && matchesActivity
    })
  }, [activityFilter, devices, profileFilter, searchValue])

  const { currentItems, page, setPage, totalPages } = usePagination(filteredDevices, pageSize)

  function openCreateModal() {
    setEditingDevice(null)
    setFormState(initialFormState)
    setSnmpTestResult(null)
    setModalOpen(true)
  }

  function openEditModal(device: Device) {
    setEditingDevice(device)
    setSnmpTestResult(null)
    setFormState({
      name: device.name,
      ipAddress: device.ipAddress,
      port: device.port,
      snmpVersion: device.snmpVersion,
      community: device.community,
      profile: device.profile,
      deviceType: device.deviceType,
      vendor: device.vendor || '',
      preferredInterface: device.preferredInterface || '',
      isActive: device.isActive,
    })
    setModalOpen(true)
  }

  function updateFormState(updater: (current: DevicePayload) => DevicePayload) {
    setFormState(updater)
    setSnmpTestResult(null)
  }

  async function handleTestSnmp() {
    try {
      setTestingSnmp(true)
      const response = await testSnmpConnectivity(formState)
      setSnmpTestResult(response)
    } catch (testError) {
      setSnmpTestResult({
        success: false,
        message: getApiErrorMessage(testError),
        responseTimeMs: 0,
      })
    } finally {
      setTestingSnmp(false)
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      setSubmitting(true)
      if (editingDevice) {
        await updateDevice(editingDevice.id, formState)
      } else {
        await createDevice(formState)
      }

      setModalOpen(false)
      await loadDevices()
    } catch (submitError) {
      setError(getApiErrorMessage(submitError))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!deviceToDelete) {
      return
    }

    try {
      setSubmitting(true)
      await deleteDevice(deviceToDelete.id)
      setDeviceToDelete(null)
      await loadDevices()
    } catch (deleteError) {
      setError(getApiErrorMessage(deleteError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <Box
        title=""
        action={
          <DevicesToolbar
            searchValue={searchValue}
            profileFilter={profileFilter}
            activityFilter={activityFilter}
            pageSize={pageSize}
            onSearchChange={(value) => {
              setSearchValue(value)
              setPage(1)
            }}
            onProfileFilterChange={(value) => {
              setProfileFilter(value)
              setPage(1)
            }}
            onActivityFilterChange={(value) => {
              setActivityFilter(value)
              setPage(1)
            }}
            onPageSizeChange={(value) => {
              setPageSize(value)
              setPage(1)
            }}
            onCreate={openCreateModal}
          />
        }
      >
        <DevicesTable
          devices={currentItems}
          loading={loading}
          error={error}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onEdit={openEditModal}
          onDelete={setDeviceToDelete}
        />
      </Box>

      <Modal
        open={modalOpen}
        onClose={() => {
          if (!submitting && !testingSnmp) {
            setModalOpen(false)
          }
        }}
        title={editingDevice ? 'Edit device' : 'Add device'}
        description="All endpoints are stored in MariaDB and picked up by the Python poller on the next cycle. Use device type, vendor, and preferred interface to guide interface selection."
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Device Name"
              value={formState.name}
              onChange={(event) => updateFormState((current) => ({ ...current, name: event.target.value }))}
              required
            />
            <Input
              label="IP / Host"
              value={formState.ipAddress}
              onChange={(event) => updateFormState((current) => ({ ...current, ipAddress: event.target.value }))}
              required
            />
            <Input
              label="Port"
              type="number"
              value={formState.port}
              onChange={(event) => updateFormState((current) => ({ ...current, port: Number(event.target.value) }))}
              required
            />
            <Input
              label="Community"
              value={formState.community}
              onChange={(event) => updateFormState((current) => ({ ...current, community: event.target.value }))}
              required
            />
            <Input
              label="Vendor"
              value={formState.vendor}
              onChange={(event) => updateFormState((current) => ({ ...current, vendor: event.target.value }))}
              placeholder="Generic, MikroTik, Cisco, Fortinet"
            />
            <Input
              label="Preferred Interface"
              value={formState.preferredInterface}
              onChange={(event) =>
                updateFormState((current) => ({ ...current, preferredInterface: event.target.value }))
              }
              placeholder="eth0, ether1, Wi-Fi, ens160"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--color-text-strong)]">
              SNMP Version
              <select
                className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm"
                value={formState.snmpVersion}
                onChange={(event) =>
                  updateFormState((current) => ({ ...current, snmpVersion: event.target.value as '1' | '2c' }))
                }
              >
                <option value="1">1</option>
                <option value="2c">2c</option>
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--color-text-strong)]">
              Profile
              <select
                className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm"
                value={formState.profile}
                onChange={(event) =>
                  updateFormState((current) => ({
                    ...current,
                    profile: event.target.value as DevicePayload['profile'],
                    ...getProfileDefaults(event.target.value as DevicePayload['profile']),
                  }))
                }
              >
                {PROFILE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--color-text-strong)]">
              Device Type
              <select
                className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm"
                value={formState.deviceType}
                onChange={(event) =>
                  updateFormState((current) => ({
                    ...current,
                    deviceType: event.target.value as DevicePayload['deviceType'],
                  }))
                }
              >
                {DEVICE_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--color-text-strong)]">
              Polling
              <select
                className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm"
                value={formState.isActive ? 'true' : 'false'}
                onChange={(event) =>
                  updateFormState((current) => ({ ...current, isActive: event.target.value === 'true' }))
                }
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </label>
          </div>

          {snmpTestResult ? (
            <div
              className={`rounded-md border p-3 text-sm ${
                snmpTestResult.success
                  ? 'border-[#9bd4b8] bg-[#f0fbf5] text-[#1f6f4a]'
                  : 'border-[#d9a0a0] bg-[#fff5f5] text-[#8b3838]'
              }`}
            >
              <div className="font-semibold">
                {snmpTestResult.success ? 'SNMP test successful' : 'SNMP test failed'}
              </div>
              <div className="mt-1">
                {snmpTestResult.message} Response time: {snmpTestResult.responseTimeMs}ms.
              </div>
              {snmpTestResult.systemName || snmpTestResult.systemDescription ? (
                <div className="mt-2 text-xs opacity-90">
                  {snmpTestResult.systemName ? <div>System name: {snmpTestResult.systemName}</div> : null}
                  {snmpTestResult.systemDescription ? (
                    <div className="line-clamp-2">Description: {snmpTestResult.systemDescription}</div>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="flex justify-end gap-3 border-t border-[color:var(--color-line)] pt-4">
            <Button
              variant="secondary"
              type="button"
              onClick={() => {
                void handleTestSnmp()
              }}
              disabled={submitting || testingSnmp}
            >
              {testingSnmp ? 'Testing...' : 'Test SNMP'}
            </Button>
            <Button variant="secondary" type="button" onClick={() => setModalOpen(false)} disabled={submitting || testingSnmp}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || testingSnmp}>
              {submitting ? 'Saving...' : editingDevice ? 'Save changes' : 'Create device'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deviceToDelete)}
        title="Delete device"
        description={
          deviceToDelete
            ? `Remove ${deviceToDelete.name} from active monitoring? This uses a soft delete and keeps the record in the database.`
            : ''
        }
        confirmLabel={submitting ? 'Deleting...' : 'Delete'}
        onClose={() => {
          if (!submitting) {
            setDeviceToDelete(null)
          }
        }}
        onConfirm={() => {
          void handleDelete()
        }}
      />
    </div>
  )
}

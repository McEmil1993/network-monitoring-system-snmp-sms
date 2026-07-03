import {
  BellAlertIcon,
  BuildingOffice2Icon,
  ChartBarSquareIcon,
  CpuChipIcon,
  ChatBubbleLeftRightIcon,
  DocumentChartBarIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  UsersIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { NavLink } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { appStore, useAppStore } from '@/store'
import { APP_NAME, ROUTES } from '@/utils/constants'
import { cn } from '@/utils/helpers'

const navigationItems = [
  {
    label: 'Dashboard',
    icon: ChartBarSquareIcon,
    to: ROUTES.dashboard,
  },
  {
    label: 'Devices',
    icon: CpuChipIcon,
    to: ROUTES.devices,
  },
  {
    label: 'Users',
    icon: UsersIcon,
    to: ROUTES.users,
  },
  {
    label: 'Alerts',
    icon: BellAlertIcon,
    to: ROUTES.alerts,
  },
  {
    label: 'Reports',
    icon: DocumentChartBarIcon,
    to: ROUTES.reports,
  },
  {
    label: 'Audit Trail',
    icon: ClipboardDocumentListIcon,
    to: ROUTES.auditLogs,
  },
  {
    label: 'System Config',
    icon: Cog6ToothIcon,
    to: ROUTES.systemConfig,
  },
  {
    label: 'SMS Logs',
    icon: ChatBubbleLeftRightIcon,
    to: ROUTES.smsLogs,
  },
]

export function Sidebar() {
  const sidebarOpen = useAppStore((state) => state.sidebarOpen)

  return (
    <>
      {sidebarOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-[#102033]/35 lg:hidden"
          onClick={appStore.actions.closeSidebar}
          aria-label="Close sidebar overlay"
        />
      ) : null}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col overflow-y-auto border-r border-[#24272b] bg-[#2b2b2b] px-0 py-0 transition duration-300 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-[62px] items-center justify-between border-b border-[#41464d] px-4">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-md bg-[color:var(--color-brand-500)] text-white">
              <BuildingOffice2Icon className="size-4" />
            </span>
            <div>
              <p className="font-display text-base font-semibold text-white">{APP_NAME}</p>
              <p className="text-xs uppercase tracking-[0.12em] text-[#9bb7cf]">SNMP + SMS</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="border-[#4a5158] text-[#e3e7ea] lg:hidden" onClick={appStore.actions.closeSidebar}>
            <XMarkIcon className="size-5" />
          </Button>
        </div>

        <nav className="mt-3 space-y-0 px-3">
          {navigationItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={appStore.actions.closeSidebar}
                className={({ isActive }) =>
                  cn(
                    'mt-1 flex items-center gap-3 rounded-md border border-transparent px-4 py-3 text-sm font-medium transition',
                    isActive
                      ? 'border-[#5a6068] bg-[#454a51] text-white'
                      : 'text-[#e3e7ea] hover:bg-[#3b4046]',
                  )
                }
              >
                <Icon className="size-5" />
                {item.label}
              </NavLink>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

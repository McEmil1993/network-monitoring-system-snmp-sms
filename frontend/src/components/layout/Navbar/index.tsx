import {
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline'
import { useEffect, useRef } from 'react'

import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useToggle } from '@/hooks/useToggle'
import { recordAuditEvent } from '@/services/monitoringService'
import { appStore } from '@/store'

export function Navbar() {
  const { currentUser, signOut } = useAuth()
  const dropdown = useToggle(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        dropdown.close()
      }
    }

    if (dropdown.value) {
      window.addEventListener('mousedown', handlePointerDown)
    }

    return () => {
      window.removeEventListener('mousedown', handlePointerDown)
    }
  }, [dropdown])

  return (
    <header className="sticky top-0 z-20 border-b border-[#24272b] bg-[#2b2b2b]">
      <div className="flex h-[62px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="border-[#4f555d] bg-[#454a51] text-[#eef2f5] hover:bg-[#50565e] lg:hidden"
            onClick={appStore.actions.openSidebar}
          >
            <Bars3Icon className="size-5" />
          </Button>
          <div>
            <p className="text-sm font-semibold text-white">Monitoring Workspace</p>
            <p className="text-xs text-[#b6c4cf]">Live SNMP polling and SMS alerting</p>
          </div>
        </div>
        {currentUser ? (
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={dropdown.toggle}
              className="flex items-center gap-3 rounded-md border border-[#4f555d] bg-[#454a51] px-3 py-1 text-left"
            >
              <Avatar user={currentUser} size="sm" />
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-white">
                  {currentUser.first_name} {currentUser.last_name}
                </p>
                <p className="text-xs text-[#b6c4cf]">{currentUser.role}</p>
              </div>
              <ChevronDownIcon className="size-4 text-[#d9e3ea]" />
            </button>

            {dropdown.value ? (
              <div className="absolute right-0 top-[calc(100%+0.5rem)] min-w-[180px] rounded-md border border-[color:var(--color-line)] bg-white py-1 shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    dropdown.close()
                    void recordAuditEvent({
                      category: 'auth',
                      action: 'logout',
                      entityType: 'user',
                      entityId: currentUser.id,
                      description: `${currentUser.username} signed out`,
                    }).catch(() => undefined)
                    signOut()
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm font-medium text-[color:var(--color-text-strong)] hover:bg-[#f3f6f9]"
                >
                  <ArrowLeftOnRectangleIcon className="size-4" />
                  Sign out
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </header>
  )
}

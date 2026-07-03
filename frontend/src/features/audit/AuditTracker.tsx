import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

import { appStore } from '@/app/store'
import { recordAuditEvent } from '@/services/monitoringService'

const DEDUPE_WINDOW_MS = 2500

function getButtonLabel(button: HTMLButtonElement) {
  return (
    button.getAttribute('title') ||
    button.getAttribute('aria-label') ||
    button.textContent?.replace(/\s+/g, ' ').trim() ||
    'Button'
  )
}

export function AuditTracker() {
  const location = useLocation()
  const lastEventRef = useRef<{ key: string; timestamp: number } | null>(null)

  function shouldSkipDuplicate(key: string) {
    const now = Date.now()
    const lastEvent = lastEventRef.current

    if (lastEvent && lastEvent.key === key && now - lastEvent.timestamp < DEDUPE_WINDOW_MS) {
      return true
    }

    lastEventRef.current = { key, timestamp: now }
    return false
  }

  useEffect(() => {
    const currentUser = appStore.getState().currentUser
    if (!currentUser) {
      return
    }

    const path = `${location.pathname}${location.search}`
    const key = `page_view:${path}`

    if (shouldSkipDuplicate(key)) {
      return
    }

    void recordAuditEvent({
      category: 'navigation',
      action: 'page_view',
      entityType: 'route',
      entityId: path,
      description: `Visited ${path}`,
      metadata: { path },
    }).catch(() => undefined)
  }, [location.pathname, location.search])

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target
      if (!(target instanceof Element)) {
        return
      }

      const button = target.closest('button')
      const currentUser = appStore.getState().currentUser

      if (!button || !currentUser || button.dataset.auditIgnore === 'true') {
        return
      }

      const label = getButtonLabel(button)
      const path = `${window.location.pathname}${window.location.search}`
      const key = `button_click:${path}:${label}`

      if (shouldSkipDuplicate(key)) {
        return
      }

      void recordAuditEvent({
        category: 'ui',
        action: 'button_click',
        entityType: 'button',
        entityId: label,
        description: `Clicked ${label}`,
        metadata: { path, label },
      }).catch(() => undefined)
    }

    document.addEventListener('click', handleClick, true)

    return () => {
      document.removeEventListener('click', handleClick, true)
    }
  }, [])

  return null
}

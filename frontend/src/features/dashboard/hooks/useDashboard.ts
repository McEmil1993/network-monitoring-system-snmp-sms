import { useEffect, useState } from 'react'

import { getDashboardSummary } from '@/features/dashboard/services'
import type { DashboardSummary } from '@/types/global'

type DashboardState = {
  summary: DashboardSummary | null
}

export function useDashboard() {
  const [data, setData] = useState<DashboardState>({
    summary: null,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadDashboard() {
      try {
        setLoading(true)
        const summary = await getDashboardSummary()

        if (!cancelled) {
          setData({
            summary,
          })
          setError(null)
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load dashboard.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadDashboard()

    return () => {
      cancelled = true
    }
  }, [])

  return {
    ...data,
    loading,
    error,
  }
}

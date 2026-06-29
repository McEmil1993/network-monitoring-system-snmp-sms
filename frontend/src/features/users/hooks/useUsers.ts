import { useEffect, useMemo, useState } from 'react'

import { getUsers } from '@/features/users/services'
import { getApiErrorMessage } from '@/services/apiClient'
import { useDebounce } from '@/hooks/useDebounce'
import type { User } from '@/types/global'
import { matchesSearch } from '@/utils/helpers'

export function useUsers(searchValue: string, statusFilter: string) {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const debouncedSearch = useDebounce(searchValue, 250)

  async function loadUsers() {
    try {
      setLoading(true)
      const fetchedUsers = await getUsers()

      setUsers(fetchedUsers)
      setError(null)
    } catch (loadError) {
      setError(getApiErrorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let cancelled = false

    async function loadUsersSafe() {
      try {
        setLoading(true)
        const fetchedUsers = await getUsers()

        if (!cancelled) {
          setUsers(fetchedUsers)
          setError(null)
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

    void loadUsersSafe()

    return () => {
      cancelled = true
    }
  }, [])

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter
      const haystack = [
        user.first_name,
        user.last_name,
        user.email,
        user.department,
        user.role,
        user.location,
      ].join(' ')
      const matchesQuery = !debouncedSearch || matchesSearch(haystack, debouncedSearch)

      return matchesStatus && matchesQuery
    })
  }, [debouncedSearch, statusFilter, users])

  return {
    users: filteredUsers,
    loading,
    error,
    setUsers,
    refreshUsers: loadUsers,
  }
}

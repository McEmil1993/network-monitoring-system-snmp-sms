import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '@/features/auth/hooks/useAuth'
import { ROUTES } from '@/utils/constants'

export function AuthGuard() {
  const location = useLocation()
  const { currentUser, isHydrated } = useAuth()

  if (!isHydrated) {
    return null
  }

  if (!currentUser) {
    return <Navigate to={ROUTES.login} replace state={{ from: location }} />
  }

  return <Outlet />
}

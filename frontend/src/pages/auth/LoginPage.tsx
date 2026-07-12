import {
  ArrowRightIcon,
  LockClosedIcon,
  ServerStackIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline'
import { startTransition, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { appStore } from '@/store'
import { getApiErrorMessage } from '@/services/apiClient'
import { loginUser } from '@/services/authService'
import type { AuthUser } from '@/types/global'
import { APP_NAME, ROUTES } from '@/utils/constants'
import { useAuth } from '@/features/auth/hooks/useAuth'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser, isHydrated } = useAuth()

  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('Admin@123')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const redirectPath =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ||
    ROUTES.dashboard

  if (!isHydrated) {
    return null
  }

  if (currentUser) {
    return <Navigate to={redirectPath} replace />
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      setIsSubmitting(true)
      setError('')

      const result = await loginUser(username, password)

      finalizeLogin(result.user, result.token)
    } catch (loginError) {
      setError(getApiErrorMessage(loginError))
    } finally {
      setIsSubmitting(false)
    }
  }

  function finalizeLogin(user: AuthUser, token: string) {
    appStore.actions.signIn(user, token)

    startTransition(() => {
      navigate(redirectPath, { replace: true })
    })
  }

  return (
    <div className="bg-mesh min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <Card className="overflow-hidden shadow-xl">
          {/* Header */}
          <div className="border-b border-[#274e6d] bg-[#3481c2] px-6 py-4">
            <div className="flex items-center gap-3 text-white">
              <span className="flex size-10 items-center justify-center rounded-md bg-white/15">
                <ServerStackIcon className="size-5" />
              </span>

              <div>
                <p className="text-lg font-semibold">{APP_NAME}</p>
                <p className="text-xs uppercase tracking-[0.12em] text-[#d7e8f6]">
                  Static Access Panel
                </p>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <div className="p-6">
            <div className="rounded-md border border-[color:var(--color-line)] bg-white">
              <div className="border-b border-[color:var(--color-line)] bg-[#eef3f7] px-4 py-3">
                <h2 className="text-base font-semibold text-[color:var(--color-text-strong)]">
                  Sign In
                </h2>

                <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                  Authenticated against the backend API.
                </p>
              </div>

              <form className="space-y-4 p-4" onSubmit={handleSubmit}>
                <Input
                  label="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  icon={<UserCircleIcon className="size-5" />}
                />

                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  error={error}
                  icon={<LockClosedIcon className="size-5" />}
                />

                <Button
                  type="submit"
                  fullWidth
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? 'Signing in...'
                    : 'Login to Monitoring Console'}

                  {!isSubmitting && (
                    <ArrowRightIcon className="size-4" />
                  )}
                </Button>
              </form>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
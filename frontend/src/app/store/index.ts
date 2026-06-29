import { useSyncExternalStore } from 'react'

import type { AuthUser } from '@/types/global'

const AUTH_COOKIE_KEY = 'sir-felix-auth-user'
const COOKIE_MAX_AGE = 60 * 60 * 8

type AppState = {
  currentUser: AuthUser | null
  isHydrated: boolean
  sidebarOpen: boolean
  theme: 'light'
}

let state: AppState = {
  currentUser: readPersistedUser(),
  isHydrated: false,
  sidebarOpen: false,
  theme: 'light',
}

const listeners = new Set<() => void>()

function emitChange() {
  listeners.forEach((listener) => listener())
}

function setState(updater: Partial<AppState> | ((currentState: AppState) => AppState)) {
  state =
    typeof updater === 'function'
      ? updater(state)
      : {
          ...state,
          ...updater,
        }

  emitChange()
}

function persistUser(user: AuthUser | null) {
  if (typeof window === 'undefined') {
    return
  }

  if (!user) {
    document.cookie = `${AUTH_COOKIE_KEY}=; Max-Age=0; Path=/; SameSite=Lax`
    return
  }

  document.cookie = `${AUTH_COOKIE_KEY}=${encodeURIComponent(
    JSON.stringify(user),
  )}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax`
}

function readPersistedUser(): AuthUser | null {
  if (typeof window === 'undefined') {
    return null
  }

  const rawValue = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(`${AUTH_COOKIE_KEY}=`))
    ?.split('=')
    .slice(1)
    .join('=')

  if (!rawValue) {
    return null
  }

  try {
    return JSON.parse(decodeURIComponent(rawValue)) as AuthUser
  } catch {
    document.cookie = `${AUTH_COOKIE_KEY}=; Max-Age=0; Path=/; SameSite=Lax`
    return null
  }
}

export const appStore = {
  getState: () => state,
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  actions: {
    hydrate() {
      setState({ currentUser: readPersistedUser(), isHydrated: true })
    },
    signIn(user: AuthUser) {
      persistUser(user)
      setState({ currentUser: user, isHydrated: true })
    },
    signOut() {
      persistUser(null)
      setState({ currentUser: null, isHydrated: true, sidebarOpen: false })
    },
    openSidebar() {
      setState({ sidebarOpen: true })
    },
    closeSidebar() {
      setState({ sidebarOpen: false })
    },
    toggleSidebar() {
      setState((currentState) => ({
        ...currentState,
        sidebarOpen: !currentState.sidebarOpen,
      }))
    },
  },
}

export function useAppStore<T>(selector: (state: AppState) => T) {
  return useSyncExternalStore(appStore.subscribe, () => selector(state), () => selector(state))
}

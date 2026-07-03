import { useSyncExternalStore } from 'react'

import type { AuthUser } from '@/types/global'

export const AUTH_SESSION_KEY = 'sir-felix-auth-session'

type AuthSession = {
  user: AuthUser
  token: string
}

type AppState = {
  currentUser: AuthUser | null
  authToken: string | null
  isHydrated: boolean
  sidebarOpen: boolean
  theme: 'light'
}

let state: AppState = {
  currentUser: readPersistedSession()?.user ?? null,
  authToken: readPersistedSession()?.token ?? null,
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

function persistSession(session: AuthSession | null) {
  if (typeof window === 'undefined') {
    return
  }

  if (!session) {
    window.localStorage.removeItem(AUTH_SESSION_KEY)
    return
  }

  window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session))
}

function readPersistedSession(): AuthSession | null {
  if (typeof window === 'undefined') {
    return null
  }

  const rawValue = window.localStorage.getItem(AUTH_SESSION_KEY)

  if (!rawValue) {
    return null
  }

  try {
    const session = JSON.parse(rawValue) as AuthSession
    if (!session.user || !session.token) {
      throw new Error('Invalid auth session')
    }
    return session
  } catch {
    window.localStorage.removeItem(AUTH_SESSION_KEY)
    return null
  }
}

export function getAuthToken() {
  return readPersistedSession()?.token ?? null
}

export const appStore = {
  getState: () => state,
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  actions: {
    hydrate() {
      const session = readPersistedSession()
      setState({ currentUser: session?.user ?? null, authToken: session?.token ?? null, isHydrated: true })
    },
    signIn(user: AuthUser, token: string) {
      persistSession({ user, token })
      setState({ currentUser: user, authToken: token, isHydrated: true })
    },
    signOut() {
      persistSession(null)
      setState({ currentUser: null, authToken: null, isHydrated: true, sidebarOpen: false })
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

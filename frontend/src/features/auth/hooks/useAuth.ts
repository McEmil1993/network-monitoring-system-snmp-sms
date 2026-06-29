import { useAppStore } from '@/app/store'
import { appStore } from '@/app/store'

export function useAuth() {
  const currentUser = useAppStore((state) => state.currentUser)
  const isHydrated = useAppStore((state) => state.isHydrated)

  return {
    currentUser,
    isHydrated,
    signOut: appStore.actions.signOut,
  }
}

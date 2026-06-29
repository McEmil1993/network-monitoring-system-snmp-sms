import { useEffect, type PropsWithChildren } from 'react'

import { appStore } from '@/app/store'

export function AppProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    appStore.actions.hydrate()
    document.documentElement.dataset.theme = 'light'
  }, [])

  return children
}

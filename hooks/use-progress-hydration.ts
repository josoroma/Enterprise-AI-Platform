import { useEffect } from 'react'

import { PROGRESS_KEY } from '@/lib/progress/constants'
import { progressStore } from '@/lib/progress/store'

/**
 * Loads saved progress after hydration, and again when another tab saves. A
 * page the browser kept for its back button heard nothing in the meantime.
 */
export const useProgressHydration = (): void => {
  useEffect(() => {
    void progressStore.persist.rehydrate()
    const onStorage = (event: StorageEvent) => {
      if (event.key === PROGRESS_KEY) void progressStore.persist.rehydrate()
    }
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) void progressStore.persist.rehydrate()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', onPageShow)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [])
}

import { useSyncExternalStore } from 'react'

import { progressStore } from '@/lib/progress/store'

const subscribe = (onChange: () => void) =>
  progressStore.persist.onFinishHydration(onChange)

/**
 * Whether saved progress is in the store yet. False on the static page, where
 * an empty store says nothing about the reader.
 */
export const useProgressLoaded = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => progressStore.persist.hasHydrated(),
    () => false,
  )

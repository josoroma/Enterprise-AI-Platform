'use client'

import { useProgressHydration } from '@/hooks/use-progress-hydration'

/** Loads saved progress once per page. Renders nothing. */
export const ProgressLoader = () => {
  useProgressHydration()
  return null
}

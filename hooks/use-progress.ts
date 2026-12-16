import { useStore } from 'zustand'

import { progressStore } from '@/lib/progress/store'
import type { ProgressStore } from '@/lib/progress/types'

/**
 * Reads the reader's progress. Select the smallest value that answers the
 * question, and nothing built on the fly: a new object re-renders every time.
 */
export const useProgress = <Value>(
  selector: (state: ProgressStore) => Value,
): Value => useStore(progressStore, selector)

import { useState } from 'react'

import { useProgressLoaded } from '@/hooks/use-progress-loaded'
import type { ExamAttempt } from '@/lib/progress/schema'

/**
 * The choice a reader makes before an exam: with a clock or without one. There
 * is nothing to start until we know that no attempt is open on this device.
 */
export const useExamStart = (
  onStart: (clock: ExamAttempt['clock']) => void,
) => {
  const [timed, setTimed] = useState(true)
  return {
    isReady: useProgressLoaded(),
    timed,
    onTimedChange: setTimed,
    onBegin: () => onStart(timed ? 'shown' : 'off'),
  }
}

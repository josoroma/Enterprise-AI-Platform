import { useState } from 'react'

import { useProgressLoaded } from '@/hooks/use-progress-loaded'
import type { ExamSettings } from '@/lib/progress/types'

/**
 * The choices a reader makes before an exam: when to see the explanations, and
 * whether to use the clock. There is nothing to start until we know that no
 * attempt is open on this device.
 */
export const useExamStart = (onStart: (settings: ExamSettings) => void) => {
  const [instant, setInstant] = useState(true)
  const [timed, setTimed] = useState(false)
  return {
    isReady: useProgressLoaded(),
    instant,
    timed,
    // Reading explanations takes time the real exam never asks for, so the
    // clock goes along with the rehearsal until the reader says otherwise.
    onInstantChange: (on: boolean) => {
      setInstant(on)
      setTimed(!on)
    },
    onTimedChange: setTimed,
    onBegin: () =>
      onStart({
        clock: timed ? 'shown' : 'off',
        feedback: instant ? 'instant' : 'end',
      }),
  }
}

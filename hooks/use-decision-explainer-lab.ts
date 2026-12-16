import { type PointerEvent, useRef, useState } from 'react'

import type { Reasons } from '@/lib/labs/decision-explainer/types'
import {
  backToCase,
  changeFact,
  openReasons,
  settle,
  startExplainer,
} from '@/lib/labs/decision-explainer/utils'
import { viewExplainer } from '@/lib/labs/decision-explainer/view'
import type { LabProps } from '@/lib/labs/types'

/** The facts as the reader has them, and whether the box is open. */
export const useDecisionExplainerLab = ({
  spec,
  locale,
}: LabProps<'decision-explainer'>) => {
  const [state, setState] = useState(startExplainer)
  /** While a finger holds a slider, the challenge waits for it to lift. */
  const isHeld = useRef(false)

  return {
    ...viewExplainer(spec, state, locale),
    onReasonsChange: (reasons: Reasons) =>
      setState((current) => openReasons(spec, current, reasons)),
    onFactChange: (id: string, value: number | boolean) => {
      const isPassing = isHeld.current
      setState((current) => {
        const next = changeFact(spec, current, id, value)
        return isPassing ? next : settle(spec, next)
      })
    },
    onDragStart: ({ isPrimary, button }: PointerEvent) => {
      if (isPrimary && button === 0) isHeld.current = true
    },
    onDragEnd: () => {
      if (!isHeld.current) return
      isHeld.current = false
      setState((current) => settle(spec, current))
    },
    onBack: () => setState((current) => backToCase(spec, current)),
  }
}

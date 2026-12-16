import { useState } from 'react'

import type { Levels } from '@/lib/labs/value-calculator/types'
import {
  answerShare,
  moveLevel,
  resetLevels,
  startMonth,
} from '@/lib/labs/value-calculator/utils'
import { viewMonth } from '@/lib/labs/value-calculator/view'
import type { LabProps } from '@/lib/labs/types'

/** Where the sliders are, the answer given and what the month costs. */
export const useValueCalculatorLab = ({
  spec,
  locale,
}: LabProps<'value-calculator'>) => {
  const [state, setState] = useState(() => startMonth(spec))

  return {
    ...viewMonth(spec, state, locale),
    onLevelChange: (level: keyof Levels, value: number) =>
      setState((current) => moveLevel(current, level, value)),
    onGuess: () => setState((current) => answerShare(current, spec)),
    onReset: () => setState((current) => resetLevels(current, spec)),
  }
}

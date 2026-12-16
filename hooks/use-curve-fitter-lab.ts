import { useMemo, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  ARRIVE_TRANSITION,
  BEND_TRANSITION,
  ERROR_FRAMES,
  PLOT_FRAMES,
} from '@/lib/labs/curve-fitter/constants'
import type { CurveFitterView } from '@/lib/labs/curve-fitter/types'
import {
  answerFit,
  bendCurve,
  describeErrors,
  describeGoal,
  describePlot,
  drawErrors,
  drawPlot,
  measureFit,
  missByComplexity,
  nameComplexity,
  nameParts,
  readFit,
  showFresh,
  startFit,
} from '@/lib/labs/curve-fitter/utils'
import type { LabProps } from '@/lib/labs/types'

/** How much the curve bends, what the reader has seen of it, and the answer. */
export const useCurveFitterLab = ({
  spec,
  locale,
}: LabProps<'curve-fitter'>): CurveFitterView => {
  const [state, setState] = useState(startFit)
  const still = useLessMotion()
  const transition = still ? STILL_TRANSITION : BEND_TRANSITION
  const { known, fresh, axes } = spec
  const misses = useMemo(
    () => missByComplexity(known, fresh, axes.x),
    [known, fresh, axes.x],
  )
  const { task, reveal, error } = nameParts(spec, locale)

  return {
    task,
    plot: {
      narrow: drawPlot(spec, state, PLOT_FRAMES.narrow, locale),
      wide: drawPlot(spec, state, PLOT_FRAMES.wide, locale),
      xLabel: axes.x.label[locale],
      yLabel: axes.y.label[locale],
      description: describePlot(spec, state, locale),
      transition,
      arrival: still ? STILL_TRANSITION : ARRIVE_TRANSITION,
    },
    errors: {
      narrow: drawErrors(misses, state, ERROR_FRAMES.narrow),
      wide: drawErrors(misses, state, ERROR_FRAMES.wide),
      description: describeErrors(spec, misses, state, locale),
      transition,
    },
    stats: { title: error, items: measureFit(spec, misses, state, locale) },
    slider: {
      value: state.complexity,
      display: nameComplexity(state.complexity, locale),
      onValueChange: (complexity) =>
        setState((current) => bendCurve(current, complexity)),
    },
    reveal: {
      label: reveal,
      isDone: state.showsFresh,
      onReveal: () => setState(showFresh),
    },
    goal: {
      ...describeGoal(spec, misses, state, locale),
      onGuess: state.showsFresh
        ? () => setState((current) => answerFit(current, misses))
        : undefined,
    },
    reading: readFit(spec, misses, state, locale),
  }
}

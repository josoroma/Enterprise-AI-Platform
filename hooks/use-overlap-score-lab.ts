import { animate } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { THREAD_STEP_SECONDS } from '@/lib/labs/overlap-score/constants'
import type { Kind, OverlapScoreState } from '@/lib/labs/overlap-score/types'
import {
  answersOf,
  giveAnswer,
  openSummary,
  rougeOne,
  showJudge,
  startLab,
} from '@/lib/labs/overlap-score/utils'
import { viewOverlapScore } from '@/lib/labs/overlap-score/view'
import type { LabProps } from '@/lib/labs/types'

export const useOverlapScoreLab = ({
  spec,
  locale,
}: LabProps<'overlap-score'>) => {
  const [state, setState] = useState<OverlapScoreState>(() => startLab(spec))
  // How many threads are there while they come in one by one. Null: all.
  const [drawn, setDrawn] = useState<number | null>(null)
  const stopThreads = useRef<(() => void) | null>(null)
  const isStill = useLessMotion()

  useEffect(() => () => stopThreads.current?.(), [])

  const open = (next: OverlapScoreState) => {
    setState(next)
    if (next.candidate === state.candidate) return
    stopThreads.current?.()
    if (isStill) {
      setDrawn(null)
      return
    }
    const text = spec.candidates.find(({ id }) => id === next.candidate)?.text
    const { shared } = rougeOne(spec.reference[locale], text?.[locale] ?? '')
    setDrawn(0)
    const run = animate(0, shared, {
      duration: shared * THREAD_STEP_SECONDS,
      ease: 'linear',
      onUpdate: (count) => setDrawn(Math.floor(count)),
      onComplete: () => setDrawn(null),
    })
    stopThreads.current = () => run.stop()
  }

  return {
    view: viewOverlapScore(state, spec, locale, drawn),
    showsJudge: state.showsJudge,
    isStill,
    onSummaryChange: (id: string) => open(openSummary(state, id)),
    onJudgeChange: (shows: boolean) =>
      setState((current) => showJudge(current, shows)),
    onAnswer: (kind: Kind) =>
      setState((current) => giveAnswer(current, kind, answersOf(spec, locale))),
    onRestart: () => open(startLab(spec)),
  }
}

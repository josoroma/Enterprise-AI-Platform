import { useEffect, useRef, useState } from 'react'

import { shownCase } from '@/lib/labs/cases'
import { OFF } from '@/lib/labs/constants'
import type { ReviewState, Step } from '@/lib/labs/review-findings/types'
import {
  isSolved,
  openStep,
  setCategory,
  setLine,
  setWording,
  startReview,
} from '@/lib/labs/review-findings/utils'
import {
  judgeChoice,
  tellWeek,
  viewChoices,
  viewGoal,
  viewTask,
  viewWeek,
} from '@/lib/labs/review-findings/view'
import type { LabProps } from '@/lib/labs/types'

const STEPS = ['today', 'later'] as const satisfies readonly Step[]

/** What the review may report, and how far the team reads because of it. */
export const useReviewFindingsLab = ({
  spec,
  locale,
}: LabProps<'review-findings'>) => {
  const [state, setState] = useState<ReviewState>(startReview)
  const casesRef = useRef<HTMLDivElement>(null)
  const weekRef = useRef<HTMLDivElement>(null)
  const isLeaving = useRef(false)

  // The button that opens the other case goes away with the old one. Focus goes
  // to the week, and the case it belongs to scrolls in.
  useEffect(() => {
    if (!isLeaving.current) return
    isLeaving.current = false
    weekRef.current?.focus({ preventScroll: true })
    shownCase(casesRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  const open = (id: string) => {
    const step = STEPS.find((one) => one === id)
    if (step) setState((now) => openStep(now, step))
  }
  const left = STEPS.find((step) => !state.solved.includes(step))

  return {
    casesRef,
    weekRef,
    step: state.step,
    ...viewTask(spec, locale),
    cases: {
      value: state.step,
      cases: STEPS.map((id) => ({
        id,
        text: spec[id][locale],
        isDone: state.solved.includes(id),
      })),
      onValueChange: open,
    },
    week: viewWeek(spec, state, locale),
    onCategoryChange: (id: string, isOn: boolean) =>
      setState((now) => setCategory(spec, now, id, isOn)),
    choices: viewChoices(spec, state, locale),
    onLineChange: (id: string) => setState((now) => setLine(spec, now, id)),
    onWordingChange: (id: string) =>
      setState((now) => setWording(spec, now, id)),
    verdict: judgeChoice(spec, state, locale),
    reading: tellWeek(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    onAnother:
      left && left !== state.step && isSolved(spec, state)
        ? () => {
            isLeaving.current = true
            open(left)
          }
        : null,
    isAtStart:
      state.step === 'today' &&
      state.line === OFF &&
      state.off.length === 0 &&
      state.wording === null &&
      state.solved.length === 0,
    onRestart: () => {
      isLeaving.current = true
      setState(startReview())
    },
  }
}

import { useEffect, useRef, useState } from 'react'

import { nextLeft, shownCase } from '@/lib/labs/cases'
import {
  choose,
  currentCase,
  isSolved,
  readRetry,
  startRetry,
  viewChoices,
  viewDrawing,
  viewGoal,
  viewVerdict,
} from '@/lib/labs/retry-loop/utils'
import type { Choice } from '@/lib/labs/retry-loop/types'
import type { LabProps } from '@/lib/labs/types'

/** The case on screen and what the reader has sent back in each one. */
export const useRetryLoopLab = ({ spec, locale }: LabProps<'retry-loop'>) => {
  const [state, setState] = useState(() => startRetry(spec))
  const casesRef = useRef<HTMLDivElement>(null)
  const questionRef = useRef<HTMLParagraphElement>(null)
  const isLeaving = useRef(false)

  // The button that opens another case goes away with the old one. Focus goes
  // to the question, and the case it belongs to scrolls in.
  useEffect(() => {
    if (!isLeaving.current) return
    isLeaving.current = false
    questionRef.current?.focus({ preventScroll: true })
    shownCase(casesRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  const item = currentCase(spec, state)
  const isDone = isSolved(state, item)
  const another = nextLeft(spec.cases, item.id, (one) => isSolved(state, one))
  const open = (caseId: string) => setState({ ...state, caseId })

  return {
    casesRef,
    questionRef,
    cases: {
      value: item.id,
      cases: spec.cases.map((one) => ({
        id: one.id,
        text: one.happened[locale],
        isDone: isSolved(state, one),
      })),
      onValueChange: open,
    },
    choices: viewChoices(spec, state, locale),
    isDone,
    onChoose: (choice: Choice) => setState(choose(spec, state, choice)),
    drawing: viewDrawing(spec, state, locale),
    verdict: viewVerdict(spec, state, locale),
    onAnother:
      isDone && another
        ? () => {
            isLeaving.current = true
            open(another)
          }
        : null,
    reading: readRetry(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    isAtStart: Object.keys(state.sent).length === 0,
    onRestart: () => {
      isLeaving.current = true
      setState(startRetry(spec))
    },
  }
}

import { useEffect, useRef, useState } from 'react'

import type { Plan, PlannerState } from '@/lib/labs/batch-planner/types'
import {
  changePlan,
  currentCase,
  currentPlan,
  judge,
  openCase,
  startPlanner,
} from '@/lib/labs/batch-planner/utils'
import {
  readPlanner,
  viewGoal,
  viewPrice,
  viewTimeline,
  viewVerdict,
} from '@/lib/labs/batch-planner/view'
import { nextLeft, shownCase } from '@/lib/labs/cases'
import type { LabProps } from '@/lib/labs/types'

/** The job on screen and how the reader sends each one. */
export const useBatchPlannerLab = ({
  spec,
  locale,
}: LabProps<'batch-planner'>) => {
  const [state, setState] = useState(() => startPlanner(spec))
  const casesRef = useRef<HTMLDivElement>(null)
  const questionRef = useRef<HTMLParagraphElement>(null)
  const isLeaving = useRef(false)

  // The button that opens another job goes away with the old one. Focus goes
  // to the question, and the job it is about scrolls in.
  useEffect(() => {
    if (!isLeaving.current) return
    isLeaving.current = false
    questionRef.current?.focus({ preventScroll: true })
    shownCase(casesRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  const leaveFor = (next: PlannerState) => {
    isLeaving.current = true
    setState(next)
  }

  const plan = currentPlan(spec, state)
  const isSolved = judge(spec, currentCase(spec, state), plan).tone === 'good'
  const another = nextLeft(spec.cases, state.caseId, ({ id }) =>
    state.solved.includes(id),
  )

  return {
    casesRef,
    questionRef,
    cases: {
      value: state.caseId,
      cases: spec.cases.map(({ id, job }) => ({
        id,
        text: job[locale],
        isDone: state.solved.includes(id),
      })),
      onValueChange: (id: string) => setState(openCase(state, id)),
    },
    plan,
    onPlanChange: (change: Partial<Plan>) =>
      setState(changePlan(spec, state, change)),
    timeline: viewTimeline(spec, state, locale),
    verdict: viewVerdict(spec, state, locale),
    price: viewPrice(spec, state, locale),
    onAnother:
      isSolved && another ? () => leaveFor(openCase(state, another)) : null,
    reading: readPlanner(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    isAtStart: Object.keys(state.plans).length === 0,
    onRestart: () => leaveFor(startPlanner(spec)),
  }
}

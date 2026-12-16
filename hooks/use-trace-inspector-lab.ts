import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { shownCase } from '@/lib/labs/cases'
import { LAB_TEXT } from '@/lib/labs/constants'
import { TRACE_INSPECTOR_TEXT } from '@/lib/labs/trace-inspector/constants'
import type {
  TraceInspectorView,
  TraceState,
} from '@/lib/labs/trace-inspector/types'
import {
  describeReading,
  isSolved,
  markStep,
  nextUnsolved,
  openConversation,
  repairPart,
  startTrace,
  timeMoves,
  viewAnswers,
  viewMonth,
  viewSteps,
  viewTrack,
} from '@/lib/labs/trace-inspector/utils'
import type { LabProps } from '@/lib/labs/types'

/** Which conversation is open, what the reader did in each and what it shows. */
export const useTraceInspectorLab = ({
  spec,
  locale,
}: LabProps<'trace-inspector'>): TraceInspectorView => {
  const [state, setState] = useState(() => startTrace(spec))
  const still = useLessMotion()
  const casesRef = useRef<HTMLDivElement>(null)
  const questionRef = useRef<HTMLParagraphElement>(null)
  const monthRef = useRef<HTMLDivElement>(null)
  const follows = useRef(false)

  const { conversations, finding } = spec
  const current = conversations.find(({ id }) => id === state.current)
  const isOpen = !current || !isSolved(current, state.acts)
  const justSolved = !isOpen && state.acts.length > state.openedAt

  // The month fills below the buttons, where a phone would not show it.
  useEffect(() => {
    if (justSolved) monthRef.current?.scrollIntoView({ block: 'nearest' })
  }, [justSolved])

  // The button just pressed is gone, so focus goes to the question of the next
  // conversation, which can be above the top of the screen.
  useEffect(() => {
    if (!follows.current) return
    follows.current = false
    questionRef.current?.focus({ preventScroll: true })
    // The page can still be on its way to the button, and would end up there.
    window.scrollBy({ top: 0, behavior: 'instant' })
    shownCase(casesRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  const follow = (next: TraceState) => {
    follows.current = true
    setState(next)
  }

  const another = nextUnsolved(spec, state)
  const isOver = !isOpen && another === null
  const track = viewTrack(spec, state, locale)

  return {
    casesRef,
    questionRef,
    monthRef,
    cases: {
      value: state.current,
      cases: conversations.map((item) => ({
        id: item.id,
        text: item.request[locale],
        isDone: isSolved(item, state.acts),
      })),
      onValueChange: (id) => setState((before) => openConversation(before, id)),
    },
    steps: viewSteps(spec, state, locale),
    track,
    timing: timeMoves(state, track, still),
    answers: viewAnswers(spec, state, locale),
    month: viewMonth(spec, state, locale),
    next: isOpen
      ? null
      : {
          label: (another ? TRACE_INSPECTOR_TEXT.another : LAB_TEXT.restart)[
            locale
          ],
          isRestart: !another,
          onPress: () =>
            follow(
              another ? openConversation(state, another) : startTrace(spec),
            ),
        },
    goal: {
      reached: isOver,
      text: (isOver ? finding : TRACE_INSPECTOR_TEXT.goal)[locale],
    },
    reading: describeReading(spec, state, locale),
    onMark: (step) => setState((before) => markStep(spec, before, step)),
    onRepair: (part) => setState((before) => repairPart(spec, before, part)),
  }
}

import { animate } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText } from '@/lib/i18n/utils'
import {
  AGENT_LOOP_TEXT,
  LAP_SECONDS,
  SHARES,
} from '@/lib/labs/agent-loop/constants'
import { endOfCall } from '@/lib/labs/agent-loop/track'
import type { Answer, LoopState, ToolState } from '@/lib/labs/agent-loop/types'
import {
  answerCall,
  countSteps,
  goToStep,
  readLoop,
  runLoop,
  setUp,
  startLoop,
  startRun,
  stopRun,
  viewControls,
  viewDrawing,
  viewEnding,
  viewGoal,
  viewLaps,
  viewPrice,
} from '@/lib/labs/agent-loop/utils'
import type { LabProps } from '@/lib/labs/types'

/** The agent's tools and limits, the run they give and the lap on screen. */
export const useAgentLoopLab = ({ spec, locale }: LabProps<'agent-loop'>) => {
  const [state, setState] = useState<LoopState>(() => startLoop(spec))
  // The share of the lap the call has done, while it moves.
  const [at, setAt] = useState<number | null>(null)
  const still = useLessMotion()
  const stopCall = useRef<(() => void) | null>(null)
  const runner = useRef<HTMLDivElement | null>(null)
  const isLeaving = useRef(false)

  useEffect(() => () => stopCall.current?.(), [])

  // A button that starts, answers or stops a run goes away with what it did.
  // The next thing to press takes the focus it would leave nowhere.
  useEffect(() => {
    if (!isLeaving.current) return
    isLeaving.current = false
    const buttons = runner.current?.querySelectorAll('button')
    buttons?.item(buttons.length - 1)?.focus({ preventScroll: true })
  }, [state])

  const show = (next: LoopState, from: number | null) => {
    stopCall.current?.()
    stopCall.current = null
    setState(next)
    const lap = runLoop(spec, next).laps[next.step - 1]
    if (still || from === null || !lap) {
      setAt(null)
      return
    }
    const end = endOfCall(lap.outcome)
    setAt(from)
    const call = animate(from, end, {
      duration: (end - from) * LAP_SECONDS,
      ease: 'linear',
      onUpdate: setAt,
      onComplete: () => setAt(null),
    })
    stopCall.current = () => call.stop()
  }

  const leave = (next: LoopState, from: number | null) => {
    isLeaving.current = true
    show(next, from)
  }

  const run = runLoop(spec, state)
  const last = countSteps(run)
  const ending = viewEnding(spec, state, locale)

  return {
    runner,
    isStarted: state.step > 0,
    drawing: viewDrawing(spec, state, at, locale),
    laps: viewLaps(spec, state, at, locale),
    ending,
    /** The ending in one line, for a reader who hears it. */
    story: ending
      ? [ending.verdict, ending.text, ending.unused].filter(Boolean).join(' ')
      : null,
    cost: viewPrice(spec, locale),
    stepper: {
      step: state.step,
      max: last,
      display:
        state.step > run.laps.length
          ? AGENT_LOOP_TEXT.end[locale]
          : fillText(AGENT_LOOP_TEXT.lapOf[locale], {
              at: state.step,
              max: state.laps,
            }),
      onStepChange: (step: number) => {
        const next = goToStep(spec, state, step)
        // Going back shows a lap that is already done.
        show(next, next.step > state.step ? 0 : null)
      },
    },
    controls: viewControls(spec, state, locale),
    seen: {
      tones: state.seen.flatMap((place) => spec.endings[place]?.tone ?? []),
      max: spec.endings.length,
    },
    reading: readLoop(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    onStart: () => leave(startRun(spec, state), 0),
    onAnswer: (answer: Answer) => leave(answerCall(state, answer), SHARES.gate),
    onStop: () => leave(stopRun(state), null),
    onToolChange: (id: string, tool: ToolState) =>
      show(setUp(state, { tools: { ...state.tools, [id]: tool } }), null),
    onLapsChange: (laps: number) => show(setUp(state, { laps }), null),
    onSpendChange: (spend: number) => show(setUp(state, { spend }), null),
  }
}

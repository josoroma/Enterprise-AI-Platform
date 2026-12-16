import { useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { pick } from '@/lib/i18n/utils'
import { OFF, STILL_TRANSITION } from '@/lib/labs/constants'
import {
  CABLE_DELAY,
  CABLE_TRANSITION,
  FRAMES,
  ON,
} from '@/lib/labs/tool-router/constants'
import { layOut } from '@/lib/labs/tool-router/drawing'
import {
  describeChange,
  describeDrawing,
  describeState,
  say,
  viewAnswer,
  viewMessages,
  viewSheet,
  viewTallies,
} from '@/lib/labs/tool-router/texts'
import {
  changeRouter,
  pickMessage,
  startRouter,
} from '@/lib/labs/tool-router/utils'
import type { LabProps } from '@/lib/labs/types'

/** What Claude gets, where that sends each message and the one being read. */
export const useToolRouterLab = ({ spec, locale }: LabProps<'tool-router'>) => {
  const [state, setState] = useState(() => startRouter(spec))
  const [isFresh, setIsFresh] = useState(true)
  const still = useLessMotion()
  const { choices, hasWon } = state
  const change = describeChange(spec, state, locale)
  const answer = viewAnswer(spec, state, locale)

  const onChange = (control: string, value: string) => {
    setIsFresh(false)
    setState((current) => changeRouter(spec, current, control, value))
  }

  return {
    title: say('title', spec, locale),
    task: say('task', spec, locale),
    simulated: say('simulated', spec, locale),
    story: pick(spec.story, locale),
    switches: spec.controls.flatMap(({ id, label, options }) =>
      options
        ? []
        : [
            {
              id,
              label: pick(label, locale),
              isOn: choices[id] === ON,
              onChange: (isOn: boolean) => onChange(id, isOn ? ON : OFF),
            },
          ],
    ),
    pickers: spec.controls.flatMap(({ id, label, options }) =>
      options
        ? [
            {
              id,
              label: pick(label, locale),
              value: choices[id] ?? '',
              options: options.map((option) => ({
                value: option.id,
                label: pick(option.label, locale),
              })),
              onChange: (value: string) => onChange(id, value),
            },
          ]
        : [],
    ),
    drawing: {
      description: describeDrawing(spec, state, locale),
      messages: viewMessages(spec, state, locale),
      heads: [say('heads', spec, locale), say('tools', spec, locale)] as const,
      foreign: say('foreign', spec, locale),
      boards: {
        small: layOut(spec, choices, FRAMES.small, locale),
        narrow: layOut(spec, choices, FRAMES.narrow, locale),
        wide: layOut(spec, choices, FRAMES.wide, locale),
      },
      picked: state.picked,
      moveCable: (index: number) =>
        still
          ? STILL_TRANSITION
          : { ...CABLE_TRANSITION, delay: index * CABLE_DELAY },
      onPick: (index: number) => {
        setIsFresh(false)
        setState((current) => pickMessage(current, index))
      },
    },
    tallies: viewTallies(spec, choices, locale),
    change,
    answer,
    sheet: viewSheet(spec, state, locale),
    codeWords: spec.codeWords,
    reading: {
      /** Shown next to the drawing, and here only for who hears it. */
      heard: [
        change,
        answer && `${answer.went}: ${answer.verdict}. ${answer.why}`,
      ]
        .filter(Boolean)
        .join(' '),
      seen: describeState(spec, state, locale),
    },
    goal: {
      reached: hasWon,
      text: pick(hasWon ? spec.finding : spec.goal, locale),
      hint: pick(spec.hint, locale),
    },
    isAtStart: isFresh,
    onRestart: () => {
      setIsFresh(true)
      setState(startRouter(spec))
    },
  }
}

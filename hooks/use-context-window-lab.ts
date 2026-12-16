import { useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { formatNumber } from '@/lib/format/utils'
import { fillText, pick } from '@/lib/i18n/utils'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  CONTEXT_WINDOW_TEXT,
  FRAMES,
  HISTORIES,
  HISTORY_TEXT,
  MOVE_TRANSITION,
} from '@/lib/labs/context-window/constants'
import { drawWindow } from '@/lib/labs/context-window/drawing'
import {
  describeWindow,
  readWindow,
  viewFacts,
  viewKey,
} from '@/lib/labs/context-window/reading'
import type {
  History,
  SwitchId,
  SwitchView,
} from '@/lib/labs/context-window/types'
import {
  choose,
  goToTurn,
  listControls,
  runRequests,
  startWindow,
} from '@/lib/labs/context-window/utils'
import type { LabProps } from '@/lib/labs/types'

/** The turn on screen, what is kept, trimmed or done apart, and what it costs. */
export const useContextWindowLab = ({
  spec,
  locale,
}: LabProps<'context-window'>) => {
  const [state, setState] = useState(startWindow)
  const still = useLessMotion()
  const { turn, choices } = state
  const last = spec.turns.length
  const say = CONTEXT_WINDOW_TEXT
  const request = runRequests(spec, choices)[turn]
  const { history } = choices

  const switches = listControls(spec).flatMap((id): SwitchView[] => {
    if (id === 'history') return []
    const label = spec[id]?.label
    return label
      ? [{ id, label: pick(label, locale), checked: choices[id] }]
      : []
  })

  return {
    turns: spec.turns.map(({ id, title, text }, at) => ({
      id,
      title: pick(title, locale),
      text: pick(text, locale),
      isShown: at === turn,
    })),
    size: fillText(pick(say.tokensOf, locale), {
      total: formatNumber(request?.total ?? 0, locale),
      capacity: formatNumber(spec.capacity, locale),
    }),
    isOver: request?.event === 'over',
    picture: describeWindow(spec, state, locale),
    narrow: drawWindow(spec, FRAMES.narrow, state, locale),
    wide: drawWindow(spec, FRAMES.wide, state, locale),
    // The static page and the first render show the drawing in its place.
    canMove: state.hasMoved,
    transition: still ? STILL_TRANSITION : MOVE_TRANSITION,
    key: viewKey(spec, state, locale),
    facts: viewFacts(spec, state, locale),
    stepper: {
      step: turn + 1,
      max: last,
      display: fillText(pick(say.turnOf, locale), {
        at: turn + 1,
        total: last,
      }),
      onStepChange: (step: number) =>
        setState((current) => goToTurn(spec, current, step - 1)),
    },
    switches,
    history: spec.history
      ? {
          value: history,
          options: HISTORIES.map((value) => ({
            value,
            label: pick(HISTORY_TEXT[value].label, locale),
          })),
          text: fillText(pick(HISTORY_TEXT[history].text, locale), {
            whole: spec.history.whole,
          }),
          onValueChange: (value: History) =>
            setState((current) => choose(spec, current, 'history', value)),
        }
      : null,
    onSwitch: (id: SwitchId, checked: boolean) =>
      setState((current) => choose(spec, current, id, checked)),
    reading: readWindow(spec, state, locale),
    goal: {
      reached: state.isMet,
      text: state.isMet
        ? pick(spec.finding, locale)
        : fillText(
            pick(
              say[spec.whenFull === 'reject' ? 'goalReject' : 'goalCompact'],
              locale,
            ),
            { last },
          ),
      hint: pick(say.hint, locale),
    },
    simulated: [
      say.simulated,
      ...(spec.keep?.sent === 'compacted' ? [say.simulatedNotes] : []),
    ]
      .map((text) => pick(text, locale))
      .join(' '),
    isAtStart: !state.hasMoved,
    onRestart: () => setState(startWindow()),
  }
}

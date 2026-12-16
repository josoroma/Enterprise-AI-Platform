import { useEffect, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { BATCH, REST_MS } from '@/lib/labs/next-token/constants'
import type { NextTokenView } from '@/lib/labs/next-token/types'
import {
  answerLimit,
  ask,
  askedOf,
  chooseText,
  moveDial,
  moveLimit,
  settleAim,
  startLab,
} from '@/lib/labs/next-token/utils'
import { viewNextToken } from '@/lib/labs/next-token/view'
import type { LabProps } from '@/lib/labs/types'

/** What the model is asked, with which dials, and what came out. */
export const useNextTokenLab = ({
  spec,
  locale,
}: LabProps<'next-token'>): NextTokenView => {
  const [state, setState] = useState(() => startLab(spec, locale))
  const still = useLessMotion()
  const { textId, places } = state
  const asked = askedOf(state)

  // The balls need a second to land, and a dial may be on its way elsewhere.
  useEffect(() => {
    const rest = setTimeout(
      () => setState((current) => settleAim(current, spec)),
      REST_MS,
    )
    return () => clearTimeout(rest)
  }, [textId, places, asked, spec])

  return viewNextToken(state, spec, locale, still, {
    // Leaving a text or asking again means the reader is done with what is
    // there, so it counts without waiting.
    onTextChange: (id) =>
      setState((current) => chooseText(settleAim(current, spec), id)),
    onAsk: () => setState((current) => ask(settleAim(current, spec), 1)),
    onAskBatch: () =>
      setState((current) => ask(settleAim(current, spec), BATCH)),
    onDialChange: (dial, place) =>
      setState((current) => moveDial(current, dial, place)),
    onLimitChange: (limit) => setState((current) => moveLimit(current, limit)),
    onGuess: () => setState((current) => answerLimit(current, spec, locale)),
  })
}

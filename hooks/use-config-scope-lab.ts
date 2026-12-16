import { useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { FRAMES, NO_PATHS } from '@/lib/labs/config-scope/constants'
import { layBoard } from '@/lib/labs/config-scope/drawing'
import {
  describeScope,
  readScope,
  viewCards,
  viewGoal,
  viewLegend,
  viewPaths,
  viewWords,
} from '@/lib/labs/config-scope/texts'
import type { ConfigScopeView } from '@/lib/labs/config-scope/types'
import {
  changeGlob,
  moveCard,
  pickCard,
  startScope,
} from '@/lib/labs/config-scope/utils'
import type { LabProps } from '@/lib/labs/types'

/** The cards, the file each one is written in and the sessions that load it. */
export const useConfigScopeLab = ({
  spec,
  locale,
}: LabProps<'config-scope'>): ConfigScopeView => {
  const [state, setState] = useState(() => startScope(spec))
  const still = useLessMotion()
  const paths = viewPaths(spec, state, locale)

  return {
    cards: viewCards(spec, state, locale),
    card: state.card,
    onCardChange: (id) => setState((current) => pickCard(current, id)),
    boards: {
      tiny: layBoard(spec, state, FRAMES.tiny),
      narrow: layBoard(spec, state, FRAMES.narrow),
      wide: layBoard(spec, state, FRAMES.wide),
    },
    words: viewWords(spec, state, locale, (place) =>
      setState((current) => moveCard(spec, current, place)),
    ),
    description: describeScope(spec, state, locale),
    moves: state.moves,
    still,
    legend: viewLegend(spec, locale),
    paths: paths && {
      ...paths,
      onValueChange: (value) =>
        setState((current) =>
          changeGlob(spec, current, value === NO_PATHS ? null : value),
        ),
    },
    verdict: readScope(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    isAtStart: state.did === 'start',
    onRestart: () => setState(startScope(spec)),
  }
}

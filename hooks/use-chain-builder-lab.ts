import { useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText } from '@/lib/i18n/utils'
import {
  FRAMES,
  KIND_TEXT,
  MAX_LINKS,
} from '@/lib/labs/chain-builder/constants'
import type { ChainBuilderView } from '@/lib/labs/chain-builder/types'
import {
  addLink,
  clearLinks,
  describeChain,
  describeDrawing,
  describeGoal,
  drawChain,
  readChain,
  removeLink,
  startChain,
} from '@/lib/labs/chain-builder/utils'
import type { LabProps } from '@/lib/labs/types'

/** The job on screen and the chain the reader has put together for each one. */
export const useChainBuilderLab = ({
  spec,
  locale,
}: LabProps<'chain-builder'>): ChainBuilderView => {
  const [state, setState] = useState(() => startChain(spec))
  const still = useLessMotion()
  const { order, chain, current } = readChain(spec, state)

  return {
    drawing: {
      order: order.id,
      narrow: drawChain(spec, state, FRAMES.narrow, locale),
      wide: drawChain(spec, state, FRAMES.wide, locale),
      description: describeDrawing(spec, state, locale),
      still,
    },
    cases: {
      value: order.id,
      cases: spec.orders.map(({ id, text }) => ({
        id,
        text: text[locale],
        isDone: state.solved.includes(id),
      })),
      onValueChange: (id) => setState((now) => ({ ...now, order: id })),
    },
    links: {
      label: fillText(KIND_TEXT[spec.connectorKind].add[locale], {
        max: MAX_LINKS,
      }),
      options: spec.connectors.map(({ id, name }) => ({
        id,
        name: name[locale],
      })),
      isFull: chain.length === MAX_LINKS,
      isEmpty: chain.length === 0,
      onAdd: (id) => setState((now) => addLink(spec, now, id)),
      onRemove: () => setState((now) => removeLink(spec, now)),
      onClear: () => setState((now) => clearLinks(spec, now)),
    },
    sample: { text: current.sample[locale], lang: current.sample.lang },
    goal: describeGoal(spec, state, locale),
    reading: describeChain(spec, state, locale),
  }
}

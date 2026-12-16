import { type KeyboardEvent, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText, pick } from '@/lib/i18n/utils'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  DATASET_CURATOR_TEXT,
  FRAMES,
  MOVE_TRANSITION,
} from '@/lib/labs/dataset-curator/constants'
import { layPiles, layStrip } from '@/lib/labs/dataset-curator/geometry'
import {
  actionFor,
  decideExample,
  listPending,
  openExample,
  startCurator,
  trainModel,
} from '@/lib/labs/dataset-curator/state'
import type { Action, Frame } from '@/lib/labs/dataset-curator/types'
import {
  describeGoal,
  describeLessons,
  describePiles,
  listSizes,
  readCurator,
  viewColumns,
  viewExample,
  viewLessons,
  viewTests,
  viewTiles,
} from '@/lib/labs/dataset-curator/view'
import { stepByKey } from '@/lib/labs/keys'
import type { LabProps } from '@/lib/labs/types'

/** The decision on each example, and what the model was last trained with. */
export const useDatasetCuratorLab = ({
  spec,
  locale,
}: LabProps<'dataset-curator'>) => {
  const [state, setState] = useState(() => startCurator(spec))
  const still = useLessMotion()

  const { examples } = spec
  const at = examples.findIndex(({ id }) => id === state.open)
  const open = (id: string) => setState((current) => openExample(current, id))
  const goTo = (place: number) => {
    const target = examples[place]
    return target ? () => open(target.id) : null
  }

  const columns = viewColumns(spec, state.actions, locale)
  const lessons = viewLessons(spec, state.trained)
  const trainedWith = examples.filter(
    (example) => actionFor(example, state.trained) !== 'remove',
  )
  const pending = listPending(examples, state).length
  const draw = (frame: Frame) => {
    const piles = layPiles(columns, frame)
    return { piles, strip: layStrip(lessons, piles) }
  }
  const status = (name: 'pending' | 'trainedOn', n: number) =>
    fillText(pick(DATASET_CURATOR_TEXT[name], locale), { n })

  return {
    example: viewExample(spec, state, locale),
    sizes: listSizes(spec, locale),
    onActionChange: (action: Action) =>
      setState((current) => decideExample(current, action)),
    onPrevious: goTo(at - 1),
    onNext: goTo(at + 1),

    narrow: draw(FRAMES.narrow),
    wide: draw(FRAMES.wide),
    tiles: viewTiles(spec, state, locale),
    pilesName: describePiles(spec, state.actions, locale),
    lessonsName: describeLessons(spec, state.trained, locale),
    onOpen: open,
    /** The examples are one stop for the Tab key, and arrows open them. */
    onTileKeyDown: (event: KeyboardEvent<SVGElement>, id: string) => {
      const from = examples.findIndex((example) => example.id === id)
      const to =
        event.key === 'Enter' || event.key === ' '
          ? from
          : stepByKey(event.key, from, examples.length - 1)
      if (to === undefined) return
      event.preventDefault()
      const target = examples[to]
      if (!target) return
      open(target.id)
      event.currentTarget
        .closest('[role=toolbar]')
        ?.querySelector<SVGElement>(`[data-example="${target.id}"]`)
        ?.focus()
    },

    training: {
      runs: state.runs,
      /** What falls into the model, once the reader has trained it. */
      fed: state.runs > 0 ? trainedWith.map(({ id }) => id) : [],
      status:
        pending > 0
          ? status('pending', pending)
          : status('trainedOn', trainedWith.length),
      isPending: pending > 0,
      onTrain: () => setState((current) => trainModel(spec, current)),
    },
    /** Each topic, with its test when it has one. */
    topics: spec.topics.map(({ id }) => ({
      id,
      test:
        viewTests(spec, state, locale).find(({ topic }) => topic === id) ??
        null,
    })),

    goal: {
      reached: state.isMet,
      text: describeGoal(spec, state.isMet, locale),
    },
    reading: readCurator(spec, state, locale),
    isAtStart: state.seen === 'start',
    onRestart: () => setState(startCurator(spec)),
    transition: still ? STILL_TRANSITION : MOVE_TRANSITION,
    still,
  }
}

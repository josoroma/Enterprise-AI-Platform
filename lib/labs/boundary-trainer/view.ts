import { lowerFirst } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  BOUNDARY_TRAINER_TEXT,
  GOALS,
  LABELS_TO_CHANGE,
  LAYOUTS,
  PICTURE,
  READINGS,
} from '@/lib/labs/boundary-trainer/constants'
import {
  drawBars,
  formatMeasure,
  placeLabels,
} from '@/lib/labs/boundary-trainer/plot'
import type {
  Example,
  History,
  Score,
  TrainerState,
  Training,
} from '@/lib/labs/boundary-trainer/types'
import { allExamples, countRight } from '@/lib/labs/boundary-trainer/utils'
import type { Weights } from '@/lib/labs/learning'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'

/** How many of each group the line has right, with their own labels. */
export const scoreGroups = (
  spec: BoundaryTrainerSpec,
  { isTesting }: Pick<TrainerState, 'isTesting'>,
  weights: Weights,
  locale: Locale,
): Score[] => {
  const { axes, examples, fresh, missing } = spec
  const score = (
    kind: Score['kind'],
    name: string,
    items: readonly Example[],
    isTried = true,
  ): Score => ({
    kind,
    name,
    right: isTried ? countRight(weights, items, axes) : null,
    total: items.length,
  })
  return missing
    ? [
        score('example', missing.first[locale], examples),
        score('missing', missing.label[locale], missing.examples),
      ]
    : [
        score('example', BOUNDARY_TRAINER_TEXT.examples[locale], examples),
        score('fresh', BOUNDARY_TRAINER_TEXT.fresh[locale], fresh, isTesting),
      ]
}

/** The two groups together, as the reader chooses them. */
export const nameBoth = (
  { missing }: BoundaryTrainerSpec,
  locale: Locale,
): string => (missing?.both ?? BOUNDARY_TRAINER_TEXT.bothGroups)[locale]

/** Their name inside a sentence. */
const bothInside = (spec: BoundaryTrainerSpec, locale: Locale): string =>
  lowerFirst(nameBoth(spec, locale), locale)

type Reading = {
  key: keyof typeof READINGS
  values?: Record<string, string | number>
}

const readMissing = (
  spec: BoundaryTrainerSpec,
  { step, withBoth }: TrainerState,
  { log, line }: Training,
  locale: Locale,
): Reading => {
  const all = allExamples(spec)
  const sum = countRight(line, all, spec.axes)
  const both = bothInside(spec, locale)
  if (!withBoth) {
    const right = countRight(line, spec.examples, spec.axes)
    const total = spec.examples.length
    const first = spec.missing?.first[locale] ?? ''
    if (right < total)
      return { key: 'firstOnly', values: { first, step, right, total } }
    const others = spec.missing?.examples ?? []
    return {
      key: 'unseen',
      values: {
        label: spec.missing?.label[locale] ?? '',
        right: countRight(line, others, spec.axes),
        total: others.length,
        both,
        sum,
        all: all.length,
      },
    }
  }
  const values = { step, sum, all: all.length }
  if (step === 0) return { key: 'bothStart', values }
  if (sum === all.length) return { key: 'bothLearned', values: { both } }
  const first = countRight(log[0] ?? line, all, spec.axes)
  return { key: sum < first ? 'bothWorse' : 'bothTraining', values }
}

const readChanged = (
  { examples, axes }: BoundaryTrainerSpec,
  { step, changed }: TrainerState,
  { line, restsAt, mislearned }: Training,
): Reading => {
  const right = countRight(line, examples, axes)
  const values = {
    n: changed.length,
    step,
    right,
    total: examples.length,
  }
  if (step === 0) return { key: 'changed', values }
  if (step < restsAt) return { key: 'changedTraining', values }
  if (mislearned === changed.length) return { key: 'mislearned', values }
  if (mislearned > 0) return { key: 'partly', values }
  return { key: right < examples.length ? 'bent' : 'resisted', values }
}

const readTraining = (
  { examples, fresh, axes }: BoundaryTrainerSpec,
  { step, isTesting }: TrainerState,
  { line }: Training,
  things: string,
): Reading => {
  const right = countRight(line, examples, axes)
  const values = {
    step,
    right,
    total: examples.length,
    things,
    all: fresh.length,
    fresh: countRight(line, fresh, axes),
  }
  if (right === examples.length)
    return { key: isTesting ? 'tested' : 'learned', values }
  return { key: step === 0 ? 'start' : 'training', values }
}

/** One or two sentences on what the drawing shows now. */
export const describeReading = (
  spec: BoundaryTrainerSpec,
  state: TrainerState,
  training: Training,
  locale: Locale,
): string => {
  const { axes, fresh, missing } = spec
  const readings = (): Reading[] => {
    if (missing) return [readMissing(spec, state, training, locale)]
    const main = state.changed.length
      ? readChanged(spec, state, training)
      : readTraining(spec, state, training, spec.things[locale])
    const isUnlearned = main.key === 'bent' || main.key === 'resisted'
    const isStuck =
      isUnlearned &&
      state.changed.length >= LABELS_TO_CHANGE &&
      !state.hasMislearned
    const values = {
      all: fresh.length,
      fresh: countRight(training.line, fresh, axes),
    }
    return [
      main,
      ...(state.isTesting && main.key !== 'tested'
        ? [{ key: 'testing', values } as const]
        : []),
      // What to try next comes after everything the line did.
      ...(isStuck ? [{ key: 'tryTogether' } as const] : []),
    ]
  }
  return readings()
    .map(({ key, values = {} }) => fillText(READINGS[key][locale], values))
    .join(' ')
}

export const describeGoal = (
  spec: BoundaryTrainerSpec,
  { hasLearned, hasMislearned }: TrainerState,
  locale: Locale,
): { reached: boolean; text: string } => {
  const { examples, missing } = spec
  const key = missing
    ? hasLearned
      ? 'missingDone'
      : 'missing'
    : hasLearned && hasMislearned
      ? 'done'
      : hasLearned
        ? 'learned'
        : hasMislearned
          ? 'mislearned'
          : 'start'
  return {
    reached: hasLearned && (missing !== undefined || hasMislearned),
    text: fillText(GOALS[key][locale], {
      n: examples.length,
      both: bothInside(spec, locale),
    }),
  }
}

/** The drawing in words, for who does not see it. */
export const describePicture = (
  spec: BoundaryTrainerSpec,
  state: TrainerState,
  { line }: Training,
  locale: Locale,
): string =>
  [
    fillText(PICTURE.plot[locale], {
      things: spec.things[locale],
      x: spec.axes.x.label[locale],
      y: spec.axes.y.label[locale],
    }),
    ...placeLabels(line, spec.axes, LAYOUTS.narrow).map(({ yes, corner }) =>
      fillText(PICTURE.side[locale], {
        label: spec.classes[yes ? 'yes' : 'no'][locale],
        place: PICTURE[corner][locale],
      }),
    ),
    ...scoreGroups(spec, state, line, locale).flatMap(
      ({ name, right, total }) =>
        right === null
          ? []
          : [fillText(PICTURE.right[locale], { name, right, total })],
    ),
  ].join(' ')

/** The measures of an example, and then the label it has now. */
export const describeExample = (
  { axes, classes, examples }: BoundaryTrainerSpec,
  { changed }: Pick<TrainerState, 'changed'>,
  index: number,
  locale: Locale,
): string[] => {
  const example = examples[index]
  if (!example) return []
  const isChanged = changed.includes(index)
  const label = classes[example.yes === isChanged ? 'no' : 'yes'][locale]
  return [
    fillText(BOUNDARY_TRAINER_TEXT.measures[locale], {
      x: axes.x.label[locale],
      across: formatMeasure(example.x, locale),
      y: axes.y.label[locale],
      up: formatMeasure(example.y, locale),
    }),
    fillText(
      BOUNDARY_TRAINER_TEXT[isChanged ? 'labelChanged' : 'label'][locale],
      { label },
    ),
  ]
}

/** An example as a button: what it is, how the line does on it, what it does. */
export const nameTarget = (
  spec: BoundaryTrainerSpec,
  state: TrainerState,
  { line }: Training,
  index: number,
  locale: Locale,
): string => {
  const example = spec.examples[index]
  const isRight = !example || countRight(line, [example], spec.axes) === 1
  return [
    ...describeExample(spec, state, index, locale),
    ...(isRight ? [] : [BOUNDARY_TRAINER_TEXT.onWrongSide[locale]]),
    BOUNDARY_TRAINER_TEXT.changeLabel[locale],
  ].join(' ')
}

/** What was right after each step so far, as bars and in words. */
export const describeHistory = (
  spec: BoundaryTrainerSpec,
  { step, withBoth }: TrainerState,
  { log }: Training,
  locale: Locale,
): History => {
  const items = withBoth ? allExamples(spec) : spec.examples
  return {
    bars: drawBars(log, items, spec.axes, step),
    total: items.length,
    description: fillText(BOUNDARY_TRAINER_TEXT.historyNow[locale], {
      step,
      counts: log
        .slice(0, step + 1)
        .map((weights) => countRight(weights, items, spec.axes))
        .join(', '),
    }),
  }
}

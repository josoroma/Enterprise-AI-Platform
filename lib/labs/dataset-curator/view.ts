import { formatList, formatNumber, quote } from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  DATASET_CURATOR_TEXT,
  SHAPES,
  STATUS_TEXT,
} from '@/lib/labs/dataset-curator/constants'
import { actionFor, countRight } from '@/lib/labs/dataset-curator/state'
import type {
  Action,
  Actions,
  Answer,
  Column,
  CuratorState,
  Example,
  ExampleSize,
  ExampleView,
  Lesson,
  Shape,
  Status,
  TestView,
  TileView,
} from '@/lib/labs/dataset-curator/types'
import { learnedAnswer, problemsLeft } from '@/lib/labs/dataset-curator/utils'
import type { DatasetCuratorSpec } from '@/lib/labs/schema'

type Text = keyof typeof DATASET_CURATOR_TEXT

const fill = (
  name: Text,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(pick(DATASET_CURATOR_TEXT[name], locale), values)

const quoteName = (text: Localized | undefined, locale: Locale): string =>
  quote(text?.[locale] ?? '', locale)

const isTested = ({ tests }: DatasetCuratorSpec, topic: string): boolean =>
  tests.some((test) => test.topic === topic)

/**
 * What tells one teaching from another. Where no test compares the answers of a
 * topic, two examples teach the same only if their answer is the same.
 */
const teachingOf = (
  spec: DatasetCuratorSpec,
  { topic, teaches, answer, fixed }: Example,
  action: Action,
): string => {
  const isFixed = action === 'fix' && fixed
  return isTested(spec, topic)
    ? isFixed
      ? fixed.teaches
      : teaches
    : (isFixed ? fixed : { answer }).answer.es
}

/**
 * In the order the examples bring them, not in that of the settings, where the
 * right answer is often the first one: a shape must not give it away.
 */
const listTeachings = (spec: DatasetCuratorSpec, topic: string): string[] => {
  const own = spec.examples.filter((example) => example.topic === topic)
  return [
    ...new Set([
      ...own.map((example) => teachingOf(spec, example, 'keep')),
      ...own.map((example) => teachingOf(spec, example, 'fix')),
    ]),
  ]
}

const shapeOf = (
  spec: DatasetCuratorSpec,
  topic: string,
  teaching: string,
): Shape =>
  SHAPES[
    Math.min(listTeachings(spec, topic).indexOf(teaching), SHAPES.length - 1)
  ] ?? 'circle'

const shapeFor = (
  spec: DatasetCuratorSpec,
  example: Example,
  actions: Actions,
): Shape =>
  shapeOf(
    spec,
    example.topic,
    teachingOf(spec, example, actionFor(example, actions)),
  )

export const statusOf = (example: Example, actions: Actions): Status => {
  if (!actions[example.id]) return 'new'
  const action = actionFor(example, actions)
  if (action === 'keep') return example.problem ? 'flagged' : 'kept'
  return action === 'fix' ? 'fixed' : 'removed'
}

export const viewColumns = (
  spec: DatasetCuratorSpec,
  actions: Actions,
  locale: Locale,
): Column[] =>
  spec.topics.map(({ id, label }) => {
    const own = spec.examples.filter(({ topic }) => topic === id)
    const canBe = own.map((example) =>
      (['keep', 'fix'] as const).map((action) =>
        shapeOf(spec, id, teachingOf(spec, example, action)),
      ),
    )
    const sizes = SHAPES.map(
      (shape) => canBe.filter((shapes) => shapes.includes(shape)).length,
    )
    return {
      id,
      label: label[locale],
      piles: SHAPES.map((shape) => ({
        shape,
        ids: own
          .filter((example) => shapeFor(spec, example, actions) === shape)
          .map((example) => example.id),
      })).filter(({ ids }) => ids.length > 0),
      tallest: Math.max(...sizes),
      shapes: sizes.filter((size) => size > 0).length,
    }
  })

/** The other examples still in the set that teach the same. */
const listSame = (
  spec: DatasetCuratorSpec,
  example: Example,
  actions: Actions,
): number[] => {
  const own = teachingOf(spec, example, actionFor(example, actions))
  return spec.examples.flatMap((other, at) =>
    other.id !== example.id &&
    other.topic === example.topic &&
    actionFor(other, actions) !== 'remove' &&
    teachingOf(spec, other, actionFor(other, actions)) === own
      ? [at + 1]
      : [],
  )
}

const describeSame = (
  spec: DatasetCuratorSpec,
  example: Example,
  actions: Actions,
  locale: Locale,
): string => {
  const same = listSame(spec, example, actions)
  return same.length > 0
    ? fill(same.length === 1 ? 'sameOne' : 'sameMany', locale, {
        list: formatList(
          same.map((n) => formatNumber(n, locale)),
          locale,
        ),
      })
    : fill('alone', locale, {
        topic: quoteName(
          spec.topics.find(({ id }) => id === example.topic)?.label,
          locale,
        ),
      })
}

export const viewTiles = (
  spec: DatasetCuratorSpec,
  { actions, open }: CuratorState,
  locale: Locale,
): TileView[] =>
  spec.examples.map((example, at) => {
    const status = statusOf(example, actions)
    const topic = spec.topics.find(({ id }) => id === example.topic)?.label
    return {
      id: example.id,
      number: at + 1,
      shape: shapeFor(spec, example, actions),
      status,
      isOpen: example.id === open,
      name: [
        fill('tile', locale, { n: at + 1, topic: topic?.[locale] ?? '' }),
        STATUS_TEXT[status][locale],
        ...(status === 'removed'
          ? []
          : [describeSame(spec, example, actions, locale)]),
      ].join(' '),
    }
  })

export const viewExample = (
  spec: DatasetCuratorSpec,
  { actions, open }: CuratorState,
  locale: Locale,
): ExampleView | null => {
  const at = spec.examples.findIndex(({ id }) => id === open)
  const example = spec.examples[at]
  if (!example) return null
  const status = statusOf(example, actions)
  const { answer } = (status === 'fixed' && example.fixed) || example
  return {
    id: example.id,
    number: at + 1,
    shape: shapeFor(spec, example, actions),
    status,
    place: fill('exampleOf', locale, {
      at: at + 1,
      total: spec.examples.length,
    }),
    topic:
      spec.topics.find(({ id }) => id === example.topic)?.label[locale] ?? '',
    question: example.question[locale],
    answer: answer[locale],
    action: actions[example.id] ?? '',
    options: (['keep', 'fix', 'remove'] as const)
      .filter((action) => action !== 'fix' || example.fixed)
      .map((value) => ({ value, label: fill(value, locale) })),
    why: status === 'new' ? null : example.why[locale],
  }
}

export const listSizes = (
  { examples, topics }: DatasetCuratorSpec,
  locale: Locale,
): ExampleSize[] =>
  examples.map(({ id, topic, question, answer, fixed, why }, at) => {
    const texts = [answer[locale], fixed?.answer[locale] ?? '']
    return {
      id,
      place: fill('exampleOf', locale, { at: at + 1, total: examples.length }),
      topic: topics.find((item) => item.id === topic)?.label[locale] ?? '',
      question: question[locale],
      answer: texts.sort((a, b) => b.length - a.length)[0] ?? '',
      why: why[locale],
    }
  })

/** What the model was trained with, topic by topic. */
export const viewLessons = (
  spec: DatasetCuratorSpec,
  trained: Actions,
): Lesson[] =>
  spec.topics.map(({ id }) => {
    const shapes = spec.examples
      .filter(
        (example) =>
          example.topic === id && actionFor(example, trained) !== 'remove',
      )
      .map((example) => shapeFor(spec, example, trained))
    return {
      id,
      votes: SHAPES.map((shape) => ({
        shape,
        count: shapes.filter((one) => one === shape).length,
      })).filter(({ count }) => count > 0),
      isTie:
        isTested(spec, id) &&
        shapes.length > 0 &&
        learnedAnswer(spec.examples, trained, id) === undefined,
    }
  })

const answerTest = (
  spec: DatasetCuratorSpec,
  { topic, answers, guess }: DatasetCuratorSpec['tests'][number],
  trained: Actions,
  locale: Locale,
): Answer => {
  const learned = learnedAnswer(spec.examples, trained, topic)
  const answer = answers.find(({ id }) => id === learned)
  return answer
    ? {
        verdict: answer.isRight ? 'right' : 'wrong',
        shape: shapeOf(spec, topic, answer.id),
        text: answer.text[locale],
      }
    : { verdict: 'guess', shape: null, text: guess[locale] }
}

export const viewTests = (
  spec: DatasetCuratorSpec,
  { trained, before }: Pick<CuratorState, 'trained' | 'before'>,
  locale: Locale,
): TestView[] =>
  spec.tests.map((test) => {
    const now = answerTest(spec, test, trained, locale)
    const was = answerTest(spec, test, before, locale)
    return {
      id: test.id,
      topic: test.topic,
      topicLabel:
        spec.topics.find(({ id }) => id === test.topic)?.label[locale] ?? '',
      question: test.question[locale],
      now,
      was: was.text === now.text ? null : was,
    }
  })

export const describePiles = (
  spec: DatasetCuratorSpec,
  actions: Actions,
  locale: Locale,
): string =>
  [
    fill('piles', locale),
    ...spec.topics.map(
      ({ id, label }) =>
        `${label[locale]}: ${
          spec.examples.filter(
            (example) =>
              example.topic === id && actionFor(example, actions) !== 'remove',
          ).length
        }.`,
    ),
  ].join(' ')

/** "Oil: 1 against 2", in the order of the shapes. */
export const describeLessons = (
  spec: DatasetCuratorSpec,
  trained: Actions,
  locale: Locale,
): string =>
  [
    fill('learned', locale),
    ...viewLessons(spec, trained).map(({ id, votes }) => {
      const label = spec.topics.find((topic) => topic.id === id)?.label[locale]
      const counts = isTested(spec, id)
        ? votes.map(({ count }) => count)
        : [votes.reduce((sum, { count }) => sum + count, 0)]
      return `${label}: ${counts.join(fill('against', locale)) || 0}.`
    }),
  ].join(' ')

const describeTraining = (
  spec: DatasetCuratorSpec,
  { actions, trained, before }: CuratorState,
  locale: Locale,
): string => {
  const right = countRight(spec, trained)
  const total = spec.tests.length
  const label = (topic: string) =>
    quoteName(spec.topics.find(({ id }) => id === topic)?.label, locale)
  const tests = viewTests(spec, { trained, before }, locale)
  const changed = tests.filter(({ was }) => was !== null)
  const taught = changed.filter(({ now }) => now.verdict !== 'guess')
  const lessons = viewLessons(spec, trained)
  const guessing = (isTie: boolean) =>
    tests
      .filter(
        ({ topic, now }) =>
          now.verdict === 'guess' &&
          lessons.find(({ id }) => id === topic)?.isTie === isTie,
      )
      .map(({ topic }) => label(topic))
  const none = guessing(false)
  const ties = guessing(true)
  const score =
    changed.length === 0
      ? 'noChange'
      : right === countRight(spec, before)
        ? 'sameScore'
        : 'score'
  const left = problemsLeft(spec.examples, trained)
  const leaked = spec.examples.findIndex(
    ({ id, problem }) =>
      problem === 'personal' && left.includes(id) && actions[id] === 'keep',
  )
  const sentences: [isSaid: boolean, text: string][] = [
    [true, fill(score, locale, { right, total })],
    [
      taught.length > 0,
      fill(taught.length === 1 ? 'changedOne' : 'changedMany', locale, {
        topics: formatList(
          taught.map(({ topic }) => label(topic)),
          locale,
        ),
      }),
    ],
    [
      none.length > 0,
      fill('noneLeft', locale, { topics: formatList(none, locale) }),
    ],
    [
      ties.length > 0,
      fill('tie', locale, { topics: formatList(ties, locale) }),
    ],
    [leaked >= 0, fill('personal', locale, { n: leaked + 1 })],
    [
      leaked < 0 && right === total && left.length > 0,
      fill('problems', locale, { n: left.length }),
    ],
  ]
  return sentences.flatMap(([isSaid, text]) => (isSaid ? [text] : [])).join(' ')
}

/** What the reader is seeing, about the last thing they did. */
export const readCurator = (
  spec: DatasetCuratorSpec,
  state: CuratorState,
  locale: Locale,
): string => {
  if (state.seen === 'training') return describeTraining(spec, state, locale)
  if (state.seen === 'start')
    return fill('start', locale, {
      n: spec.examples.length,
      right: countRight(spec, {}),
      total: spec.tests.length,
    })
  const at = spec.examples.findIndex(({ id }) => id === state.open)
  const example = spec.examples[at]
  if (!example) return ''
  const status = statusOf(example, state.actions)
  return [
    fill('opened', locale, { n: at + 1 }),
    ...(status === 'new'
      ? [describeSame(spec, example, state.actions, locale)]
      : [STATUS_TEXT[status][locale], example.why[locale]]),
  ].join(' ')
}

export const describeGoal = (
  spec: DatasetCuratorSpec,
  isMet: boolean,
  locale: Locale,
): string =>
  isMet ? spec.finding[locale] : fill('goal', locale, { n: spec.tests.length })

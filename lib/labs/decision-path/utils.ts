import { quote } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { nextLeft } from '@/lib/labs/cases'
import { DECISION_PATH_TEXT } from '@/lib/labs/decision-path/constants'
import type {
  Case,
  Duty,
  PathState,
  Spec,
  Walk,
} from '@/lib/labs/decision-path/types'

export const startPath = ({ cases }: Spec): PathState => ({
  current: cases[0]?.id ?? '',
  steps: {},
  missed: [],
  solved: [],
})

const caseNow = ({ cases }: Spec, { current }: PathState): Case | undefined =>
  cases.find(({ id }) => id === current)

const stepsNow = ({ current, steps }: PathState): number => steps[current] ?? 0

/** Follows a case through the questions, for as many answers as it has. */
export const walk = (
  { questions, ends }: Spec,
  { path }: Case,
  steps: number,
): Walk => {
  const passed = path
    .slice(0, steps)
    .flatMap(({ question: id, answer, why }) => {
      const question = questions.find((item) => item.id === id)
      const given = question?.answers.find((item) => item.id === answer)
      return question && given ? [{ question, answer: given, why }] : []
    })
  const at = passed.at(-1)?.answer.to ?? questions[0]?.id
  return {
    passed,
    open: questions.find(({ id }) => id === at) ?? null,
    end: ends.find(({ id }) => id === at) ?? null,
  }
}

const NOWHERE: Walk = { passed: [], open: null, end: null }

export const walkNow = (spec: Spec, state: PathState): Walk => {
  const item = caseNow(spec, state)
  return item ? walk(spec, item, stepsNow(state)) : NOWHERE
}

/** Only the answer in the case's path moves it. Any other is ruled out. */
export const answerQuestion = (
  spec: Spec,
  state: PathState,
  answer: string,
): PathState => {
  const { current, solved } = state
  const path = caseNow(spec, state)?.path ?? []
  const steps = stepsNow(state)
  const right = path[steps]
  if (!right || state.missed.includes(answer)) return state
  if (right.answer !== answer)
    return { ...state, missed: [...state.missed, answer] }
  const isOver = steps + 1 === path.length
  return {
    current,
    steps: { ...state.steps, [current]: steps + 1 },
    missed: [],
    solved: isOver && !solved.includes(current) ? [...solved, current] : solved,
  }
}

export const goBack = (state: PathState): PathState => ({
  ...state,
  steps: { ...state.steps, [state.current]: Math.max(stepsNow(state) - 1, 0) },
  missed: [],
})

export const chooseCase = (state: PathState, id: string): PathState =>
  id === state.current ? state : { ...state, current: id, missed: [] }

/** The next case with no end yet. */
export const nextUnsolved = (
  { cases }: Spec,
  { current, solved }: PathState,
): string | null => nextLeft(cases, current, ({ id }) => solved.includes(id))

export const isSolved = ({ cases }: Spec, { solved }: PathState): boolean =>
  cases.every(({ id }) => solved.includes(id))

/** With `piles`, an end has the notes of those before it, and then its own. */
export const listDuties = (
  { ends, piles }: Spec,
  endId: string,
  locale: Locale,
): Duty[] =>
  piles
    ? ends
        .slice(0, ends.findIndex(({ id }) => id === endId) + 1)
        .map(({ id, label, note }) => ({
          id,
          end: label[locale],
          note: note[locale],
          isNew: id === endId,
        }))
    : []

/** The duties of the end a case reached. */
export const viewDuties = (
  spec: Spec,
  state: PathState,
  locale: Locale,
): Duty[] => {
  const { end } = walkNow(spec, state)
  return end ? listDuties(spec, end.id, locale) : []
}

/** Everything that can be reached from a place, the place included. */
export const reachableFrom = (spec: Spec, id: string): string[] => [
  id,
  ...(spec.questions
    .find((question) => question.id === id)
    ?.answers.flatMap(({ to }) => reachableFrom(spec, to)) ?? []),
]

const TEXT = DECISION_PATH_TEXT

const numberOf = ({ questions }: Spec, id: string): number =>
  questions.findIndex((question) => question.id === id) + 1

/** Why the case contradicts the answers ruled out at the open question. */
const whyMissed = (
  spec: Spec,
  state: PathState,
  locale: Locale,
): string | null =>
  state.missed.length > 0
    ? (caseNow(spec, state)?.path[stepsNow(state)]?.why[locale] ?? null)
    : null

/** What the reader is seeing now, with the reason of the latest answer. */
export const describeReading = (
  spec: Spec,
  state: PathState,
  locale: Locale,
): string => {
  const { passed, open, end } = walkNow(spec, state)
  const why = passed.at(-1)?.why[locale] ?? ''
  if (end) {
    const duties = listDuties(spec, end.id, locale)
    return fillText(TEXT[duties.length > 1 ? 'endWithMore' : 'end'][locale], {
      why,
      end: end.label[locale],
      note: end.note[locale],
      count: duties.length,
    })
  }
  if (!open) return ''
  if (state.missed.length > 0) {
    const given = open.answers.find(({ id }) => id === state.missed.at(-1))
    return fillText(TEXT.wrong[locale], {
      answer: given?.label[locale] ?? '',
      why: whyMissed(spec, state, locale) ?? '',
    })
  }
  const left = reachableFrom(spec, open.id).filter((id) =>
    spec.ends.some((item) => item.id === id),
  )
  return fillText(TEXT[passed.length > 0 ? 'right' : 'start'][locale], {
    why,
    number: numberOf(spec, open.id),
    ends: left.length,
  })
}

/** The drawing in words. */
export const describePicture = (
  spec: Spec,
  state: PathState,
  locale: Locale,
): string => {
  const { questions, ends, cases } = spec
  const { passed, open, end } = walkNow(spec, state)
  const missed =
    open?.answers.filter(({ id }) => state.missed.includes(id)) ?? []
  const solved = cases
    .filter(({ id }) => state.solved.includes(id))
    .map((item) => walk(spec, item, item.path.length).end?.id)
  const counts = ends.flatMap(({ id, label }) => {
    const count = solved.filter((reached) => reached === id).length
    return count ? [`${quote(label[locale], locale)}, ${count}`] : []
  })
  return [
    fillText(TEXT.picture[locale], {
      questions: questions.length,
      ends: ends.length,
    }),
    passed.length > 0 &&
      fillText(TEXT.picturePath[locale], {
        steps: passed
          .map(({ question, answer }) =>
            fillText(TEXT.pictureStep[locale], {
              number: numberOf(spec, question.id),
              answer: quote(answer.label[locale], locale),
            }),
          )
          .join('; '),
      }),
    open &&
      fillText(TEXT.pictureOpen[locale], {
        number: numberOf(spec, open.id),
        answers: open.answers
          .map(({ label }) => quote(label[locale], locale))
          .join(', '),
      }),
    missed.length > 0 &&
      fillText(TEXT.pictureMissed[locale], {
        answers: missed
          .map(({ label }) => quote(label[locale], locale))
          .join(', '),
      }),
    end &&
      fillText(TEXT.pictureEnd[locale], {
        end: quote(end.label[locale], locale),
      }),
    counts.length > 0 &&
      fillText(TEXT.pictureSolved[locale], { ends: counts.join('; ') }),
  ]
    .filter(Boolean)
    .join(' ')
}

/** The question a case is at, or the end it reached and what it took. */
export const viewPrompt = (spec: Spec, state: PathState, locale: Locale) => {
  const { passed, open, end } = walkNow(spec, state)
  return {
    caseText: pick(caseNow(spec, state)?.text ?? { es: '', en: '' }, locale),
    number: open ? numberOf(spec, open.id) : null,
    text: (open?.text ?? end?.label)?.[locale] ?? '',
    detail: end
      ? fillText(TEXT.answered[locale], {
          count: passed.length,
          total: spec.questions.length,
        })
      : null,
    answers:
      open?.answers.map(({ id, label }) => ({
        id,
        label: label[locale],
        isMissed: state.missed.includes(id),
      })) ?? [],
    reason: whyMissed(spec, state, locale),
    canGoBack: passed.length > 0,
  }
}

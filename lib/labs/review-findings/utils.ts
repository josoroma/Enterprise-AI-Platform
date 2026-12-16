import { OFF } from '@/lib/labs/constants'
import type { ReviewFindingsSpec } from '@/lib/labs/review-findings/schema'
import type { ReviewState, Step, Week } from '@/lib/labs/review-findings/types'

export const startReview = (): ReviewState => ({
  step: 'today',
  line: OFF,
  off: [],
  wording: null,
  solved: [],
})

/** The places of the findings the review keeps to itself. */
const silence = (
  { categories, noisy, lines, wordings }: ReviewFindingsSpec,
  { step, line, off, wording }: ReviewState,
): Set<number> => {
  const placesOf = (ids: readonly string[]) =>
    categories
      .filter(({ id }) => ids.includes(id))
      .flatMap(({ findings }) => findings.map(({ at }) => at))
  if (step === 'today') {
    const hides = lines.find(({ id }) => id === line)?.hides ?? []
    return new Set([...placesOf(off), ...hides])
  }
  // Later starts from what solved today: only the noisy category is off.
  const keeps = wordings.find(({ id }) => id === wording)?.keeps ?? []
  return new Set(placesOf([noisy]).filter((at) => !keeps.includes(at)))
}

/** What the review reports and how far into it the team reads. */
export const readWeek = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
): Week => {
  const silent = silence(spec, state)
  const findings = spec.categories
    .flatMap((category) =>
      category.findings.map(({ at, kind }) => ({
        at,
        kind,
        category: category.id,
      })),
    )
    .toSorted((a, b) => a.at - b.at)
  const alarms = findings.filter(
    ({ at, kind }) => kind === 'false' && !silent.has(at),
  )
  const stopAt = alarms[spec.patience - 1]?.at ?? null
  return {
    stopAt,
    marks: findings.map((finding) => ({
      ...finding,
      isLast: finding.at === stopAt,
      status: silent.has(finding.at)
        ? 'hidden'
        : stopAt === null || finding.at <= stopAt
          ? 'read'
          : 'unread',
    })),
  }
}

/** Categories that are off although the team would read it all with them on. */
export const spareOff = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
): string[] =>
  state.step === 'today'
    ? state.off.filter(
        (id) =>
          readWeek(spec, {
            ...state,
            off: state.off.filter((other) => other !== id),
          }).stopAt === null,
      )
    : []

/** The team reads every serious bug and everything else it gets. */
export const isSolved = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
): boolean => {
  const { marks, stopAt } = readWeek(spec, state)
  return (
    stopAt === null &&
    marks.every(
      ({ kind, status }) => kind !== 'serious' || status === 'read',
    ) &&
    spareOff(spec, state).length === 0 &&
    (state.step === 'today' || state.wording !== null)
  )
}

/** Remembers a step the first time it is solved. */
const keepScore = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
): ReviewState =>
  isSolved(spec, state) && !state.solved.includes(state.step)
    ? { ...state, solved: [...state.solved, state.step] }
    : state

export const setLine = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
  line: string,
): ReviewState => keepScore(spec, { ...state, line })

export const setCategory = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
  id: string,
  isOn: boolean,
): ReviewState => {
  const others = state.off.filter((other) => other !== id)
  return keepScore(spec, { ...state, off: isOn ? others : [...others, id] })
}

export const setWording = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
  wording: string,
): ReviewState => keepScore(spec, { ...state, wording })

export const openStep = (state: ReviewState, step: Step): ReviewState => ({
  ...state,
  step,
})

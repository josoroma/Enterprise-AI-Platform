import {
  AIM,
  CENTERS,
  KINDS,
  RATE,
  REAL_SHARE,
  START_SHARE,
  STEPS,
  TESTED,
  TRAINED_WITH,
} from '@/lib/labs/group-balance/constants'
import type {
  BalanceState,
  Group,
  Person,
  Scores,
} from '@/lib/labs/group-balance/types'
import { isYes, trainLog, type Weights } from '@/lib/labs/learning'
import { clamp } from '@/lib/labs/numbers'
import { bell, seeded } from '@/lib/random/utils'

/** How many of the training examples come from the small group. */
export const countFew = (share: number): number =>
  Math.round((TRAINED_WITH * share) / 100)

const invent = (group: Group, count: number, seed: string): Person[] => {
  const next = seeded(`group-balance-${seed}-${group}`)
  return Array.from({ length: count }, () => {
    const yes = next() < 0.4
    const row = KINDS[group][yes ? 'yes' : 'no'].map(([middle, spread], at) => {
      const value = middle + spread * bell(next)
      const held = clamp(value, 0, at === 0 ? 12 : 10)
      return (held - (CENTERS[at] ?? 0)) / 3
    })
    return { row, yes }
  })
}

const pools = {
  many: invent('many', TRAINED_WITH, 'train'),
  few: invent('few', TRAINED_WITH, 'train'),
}

const exams = {
  many: invent('many', TESTED, 'test'),
  few: invent('few', TESTED, 'test'),
}

const see = ({ row, yes }: Person, hasExtra: boolean): Person => ({
  row: hasExtra ? row : row.slice(0, 2),
  yes,
})

/** What the trained model answers about people it had not seen. */
export const examine = (
  share: number,
  hasExtra: boolean,
): Record<Group, { answer: boolean; truth: boolean }[]> => {
  const few = countFew(share)
  const people = [
    ...pools.many.slice(0, TRAINED_WITH - few),
    ...pools.few.slice(0, few),
  ].map((person) => see(person, hasExtra))
  const start: Weights = Array.from({ length: hasExtra ? 4 : 3 }, () => 0)
  const weights = trainLog(start, people, RATE, STEPS).at(-1) ?? start
  const ask = (group: Group) =>
    exams[group].map((person) => {
      const { row, yes } = see(person, hasExtra)
      return { answer: isYes(weights, row), truth: yes }
    })
  return { many: ask('many'), few: ask('few') }
}

const measure = (share: number, hasExtra: boolean): Scores => {
  const answers = examine(share, hasExtra)
  const score = (group: Group) =>
    Math.round(
      (answers[group].filter(({ answer, truth }) => answer === truth).length /
        TESTED) *
        100,
    )
  const right = { many: score('many'), few: score('few') }
  return {
    ...right,
    all: Math.round(right.many * (1 - REAL_SHARE) + right.few * REAL_SHARE),
  }
}

const measured = new Map<string, Scores>()

/**
 * The share of right answers in each group, in whole percent. The same settings
 * always train the same model, so each one is trained once.
 */
export const measureGroups = (share: number, hasExtra: boolean): Scores => {
  const key = `${share} ${hasExtra}`
  const scores = measured.get(key) ?? measure(share, hasExtra)
  measured.set(key, scores)
  return scores
}

export const isFair = ({ many, few }: Scores): boolean =>
  many >= AIM && few >= AIM

export const startBalance = (): BalanceState => ({
  isOpen: false,
  share: START_SHARE,
  hasExtra: false,
  isSolved: false,
  before: measureGroups(START_SHARE, false),
})

/** Once the challenge is met, it stays met. */
export const changeBalance = (
  state: BalanceState,
  change: Partial<Pick<BalanceState, 'isOpen' | 'share' | 'hasExtra'>>,
): BalanceState => {
  const next = { ...state, ...change }
  return {
    ...next,
    before: measureGroups(state.share, state.hasExtra),
    isSolved:
      state.isSolved ||
      (next.isOpen && isFair(measureGroups(next.share, next.hasExtra))),
  }
}

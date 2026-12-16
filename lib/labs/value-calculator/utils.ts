import type { ValueCalculatorSpec } from '@/lib/labs/schema'
import { SHARES } from '@/lib/labs/value-calculator/constants'
import type {
  Levels,
  Month,
  MonthState,
  Option,
} from '@/lib/labs/value-calculator/types'

/**
 * What a month costs: the attempts, the fixed part, and people doing the rest.
 * Whole numbers are multiplied first, so half a dollar stays half a dollar.
 */
export const monthOf = (
  { perCase, solved, monthly = 0 }: Option,
  cases: number,
  person: number,
) => {
  const attempts = cases * perCase
  const people = (cases * (100 - solved) * person) / 100
  const total = attempts + monthly + people
  return { attempts, fixed: monthly, people, total, perCase: total / cases }
}

/** The month in which the savings have covered the setup, or undefined. */
export const paybackMonth = (
  setup: number,
  savedPerMonth: number,
): number | undefined =>
  savedPerMonth > 0 ? Math.ceil(setup / savedPerMonth) : undefined

/**
 * The lowest place of a slider from which one option costs less a month than
 * every other. Costs are straight lines along a slider, so once it is the
 * cheapest it stays so as long as the last place agrees.
 */
export const cheapestFrom = (
  stops: readonly number[],
  totalsAt: (stop: number) => readonly number[],
  option: number,
): number | undefined =>
  stops.find((stop) => {
    const totals = totalsAt(stop)
    const mine = totals[option] ?? Infinity
    return totals.every((total, index) => index === option || mine < total)
  })

export const stopsOf = ({
  min,
  max,
  step,
}: {
  min: number
  max: number
  step: number
}): number[] =>
  Array.from(
    { length: Math.round((max - min) / step) + 1 },
    (_, index) => min + index * step,
  )

/** The option the challenge asks about. The schema checks that it exists. */
export const goalOption = ({ options, goal }: ValueCalculatorSpec): Option => {
  const option = options.find(({ id }) => id === goal)
  if (!option) throw new Error(`No option is called ${goal}`)
  return option
}

export const startMonth = (spec: ValueCalculatorSpec): MonthState => ({
  solved: goalOption(spec).solved,
  attemptCents: spec.attemptCents.start,
  personCents: spec.personCents.start,
  cases: spec.volume.start,
  moved: null,
  isWrong: false,
  answered: null,
})

const LEVELS = ['solved', 'attemptCents', 'personCents', 'cases'] as const

/** A slider that stays where it was does not take the answer away. */
export const moveLevel = (
  state: MonthState,
  moved: keyof Levels,
  value: number,
): MonthState =>
  state[moved] === value
    ? state
    : { ...state, [moved]: value, moved, isWrong: false }

/** The sliders go back, and a challenge already met stays met. */
export const resetLevels = (
  state: MonthState,
  spec: ValueCalculatorSpec,
): MonthState => ({ ...startMonth(spec), answered: state.answered })

export const isAtStart = (
  state: MonthState,
  spec: ValueCalculatorSpec,
): boolean => {
  const start = startMonth(spec)
  return LEVELS.every((level) => state[level] === start[level])
}

/**
 * What every option costs with the sliders where they are. The reader compares
 * whole dollars, so those add up to the total and decide which is the cheapest.
 */
export const monthsOf = (
  spec: ValueCalculatorSpec,
  { solved, attemptCents, personCents, cases }: Levels,
): Month[] =>
  spec.options.map((listed) => {
    const option =
      listed.id === spec.goal
        ? { ...listed, solved, perCase: attemptCents / 100 }
        : listed
    const month = monthOf(option, cases, personCents / 100)
    const people = Math.round(month.people)
    const fixed = Math.round(month.fixed)
    const attempts = Math.round(month.attempts)
    return {
      option,
      people,
      fixed,
      attempts,
      total: people + fixed + attempts,
      perCase: month.perCase,
      left: Math.round((cases * (100 - option.solved)) / 100),
    }
  })

/** The goal's option wins only when it costs less than every other. */
export const cheapestOf = (months: readonly Month[], goal: string): number => {
  const order = months
    .map(({ option, total }, index) => ({ total, index, id: option.id }))
    .sort(
      (a, b) =>
        a.total - b.total ||
        Number(a.id === goal) - Number(b.id === goal) ||
        a.index - b.index,
    )
  return order[0]?.index ?? 0
}

/** The first share at which the goal's option wins, with the other sliders. */
export const answerOf = (
  spec: ValueCalculatorSpec,
  levels: Levels,
): number | undefined =>
  cheapestFrom(
    stopsOf(SHARES),
    (solved) => monthsOf(spec, { ...levels, solved }).map(({ total }) => total),
    spec.options.findIndex(({ id }) => id === spec.goal),
  )

export const answerShare = (
  state: MonthState,
  spec: ValueCalculatorSpec,
): MonthState =>
  state.solved === answerOf(spec, state)
    ? { ...state, isWrong: false, answered: state.solved }
    : { ...state, isWrong: true }

/** The month in which an option has paid for its setup, or undefined. */
export const paybackOf = (
  { option, total }: Month,
  first: Month,
): number | undefined => paybackMonth(option.setup ?? 0, first.total - total)

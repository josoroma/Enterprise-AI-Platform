import {
  BATCH_HOURS,
  DAYS_IN_MONTH,
  MOMENTS,
  SPAN,
} from '@/lib/labs/batch-planner/constants'
import type { BatchPlannerSpec } from '@/lib/labs/batch-planner/schema'
import type {
  Frame,
  Outcome,
  Plan,
  PlannerCase,
  PlannerState,
  Stretch,
  Trip,
} from '@/lib/labs/batch-planner/types'
import { clamp, round } from '@/lib/labs/numbers'

export const hoursOf = ({ value, unit }: PlannerCase['deadline']): number =>
  unit === 'hour' ? value : value / 60

/** The longest wait: one whole interval, and then everything a batch can take. */
export const worstOf = ({ way, interval }: Plan): number =>
  way === 'batch' ? interval + BATCH_HOURS : 0

/** The longest interval whose worst case meets the deadline. */
export const longestOf = (
  { intervals }: BatchPlannerSpec,
  { deadline }: PlannerCase,
): number | null =>
  intervals.findLast(
    (interval) => worstOf({ way: 'batch', interval }) <= hoursOf(deadline),
  ) ?? null

export const judge = (
  spec: BatchPlannerSpec,
  item: PlannerCase,
  plan: Plan,
): Outcome => {
  const worst = worstOf(plan)
  const longest = longestOf(spec, item)
  const isBest =
    plan.way === 'direct' ? longest === null : plan.interval === longest
  const isLate = worst > hoursOf(item.deadline)
  return { worst, longest, tone: isLate ? 'bad' : isBest ? 'good' : 'half' }
}

/** A request never catches the batch that leaves as it arrives. */
export const nextDeparture = (arrives: number, interval: number): number =>
  (Math.floor(arrives / interval) + 1) * interval

export const traceTrips = (plan: Plan, { deadline }: PlannerCase): Trip[] =>
  MOMENTS.map((arrives) => {
    const isBatch = plan.way === 'batch'
    const leaves = isBatch ? nextDeparture(arrives, plan.interval) : arrives
    return {
      arrives,
      leaves,
      returns: isBatch ? leaves + BATCH_HOURS : leaves,
      due: arrives + hoursOf(deadline),
    }
  })

export const isLate = ({ returns, due }: Trip): boolean => returns > due

/** Every batch that leaves within the drawing. */
export const departures = ({ way, interval }: Plan): number[] =>
  way === 'batch'
    ? Array.from(
        { length: Math.floor(SPAN / interval) + 1 },
        (_, index) => index * interval,
      )
    : []

/** Always the same four, some with no length, so each one can grow. */
export const stretches = ({ arrives, leaves, returns, due }: Trip): Stretch[] =>
  (
    [
      ['wait', arrives, leaves],
      ['batch', leaves, returns],
    ] as const
  ).flatMap(([kind, from, to]) => {
    const cut = clamp(due, from, to)
    return [
      { id: kind, kind, isLate: false, from, to: cut },
      { id: `${kind}-late`, kind, isLate: true, from: cut, to },
    ]
  })

export const batchesAMonth = (interval: number): number =>
  Math.round((DAYS_IN_MONTH * 24) / interval)

export const hourX = ({ left, hour }: Frame, at: number): number =>
  round(left + at * hour)

export const startPlanner = ({ cases }: BatchPlannerSpec): PlannerState => ({
  caseId: cases[0]?.id ?? '',
  plans: {},
  solved: [],
})

export const currentCase = (
  { cases }: BatchPlannerSpec,
  { caseId }: PlannerState,
): PlannerCase => {
  const found = cases.find(({ id }) => id === caseId)
  if (!found) throw new Error(`There is no case ${caseId}`)
  return found
}

export const currentPlan = (
  { start }: BatchPlannerSpec,
  { caseId, plans }: PlannerState,
): Plan => plans[caseId] ?? { way: 'batch', interval: start }

export const openCase = (
  state: PlannerState,
  caseId: string,
): PlannerState => ({ ...state, caseId })

/** A case once solved stays solved, whatever the reader tries after. */
export const changePlan = (
  spec: BatchPlannerSpec,
  state: PlannerState,
  change: Partial<Plan>,
): PlannerState => {
  const { caseId, plans, solved } = state
  const plan = { ...currentPlan(spec, state), ...change }
  const isSolved = judge(spec, currentCase(spec, state), plan).tone === 'good'
  return {
    caseId,
    plans: { ...plans, [caseId]: plan },
    solved: isSolved && !solved.includes(caseId) ? [...solved, caseId] : solved,
  }
}

export const isDone = (
  { cases }: BatchPlannerSpec,
  { solved }: PlannerState,
): boolean => cases.every(({ id }) => solved.includes(id))

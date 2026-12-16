import { WAYS } from '@/lib/labs/cost-meter/constants'
import type {
  Comparison,
  Job,
  Lengths,
  MeterState,
  Plan,
  Pose,
  RequestPrice,
  TokenPrice,
  Way,
} from '@/lib/labs/cost-meter/types'
import type { CostMeterSpec } from '@/lib/labs/schema'

/** One request at the standard price, part by part, in dollars. */
export const requestCost = (
  price: TokenPrice,
  { repeated = 0, fresh = 0, answer = 0, isCached }: Lengths,
) => {
  const million = 1_000_000
  const parts = {
    repeated: (repeated * (isCached ? price.cached : price.input)) / million,
    fresh: (fresh * price.input) / million,
    answer: (answer * price.output) / million,
  }
  return { ...parts, total: parts.repeated + parts.fresh + parts.answer }
}

const NO_TOKENS: RequestPrice = { now: 0, full: 0 }

/** Batch work cannot use the cache, so a plan that answers later pays in full. */
export const planCost = (
  { setup = 0, monthly = 0, perThousand = 0, timesTokens, isDelayed }: Plan,
  requests: number,
  months: number,
  { now, full }: RequestPrice = NO_TOKENS,
): number =>
  setup +
  months *
    (monthly +
      requests *
        (timesTokens === undefined
          ? perThousand / 1000
          : timesTokens * (isDelayed ? full : now)))

/** Less than a cent apart is a tie, so rounding never decides a winner. */
export const isCheapest = (costs: readonly number[], plan: number): boolean => {
  const mine = costs[plan]
  return mine !== undefined && costs.every((cost) => mine <= cost + 0.005)
}

/** The places of a volume slider, from 0. */
export const volumeStops = ({
  max,
  step,
}: {
  max: number
  step: number
}): number[] =>
  Array.from({ length: Math.round(max / step) + 1 }, (_, at) => at * step)

/** The lowest volume where a plan is the cheapest, alone or in a tie. */
export const firstWin = (
  stops: readonly number[],
  plans: readonly Plan[],
  plan: number,
  months: number,
  request: RequestPrice,
): number | undefined =>
  stops.find((requests) =>
    isCheapest(
      plans.map((item) => planCost(item, requests, months, request)),
      plan,
    ),
  )

const jobOf = ({ jobs }: CostMeterSpec, id: string): Job => {
  const job = jobs.find((item) => item.id === id) ?? jobs[0]
  if (!job) throw new Error('The lab has no job')
  return job
}

/** A job sets its volume and its lengths. The cache stays as the reader had it. */
export const loadJob = (
  spec: CostMeterSpec,
  id: string,
  { isCached, isFound }: Pick<MeterState, 'isCached' | 'isFound'>,
): MeterState => {
  const job = jobOf(spec, id)
  return {
    jobId: job.id,
    place: Math.round(job.requests / spec.volume.step),
    months: spec.months?.start ?? 1,
    fresh: job.fresh ?? 0,
    answer: job.answer ?? 0,
    isCached,
    moved: 'job',
    isWrong: false,
    isFound,
  }
}

export const startMeter = (spec: CostMeterSpec): MeterState =>
  loadJob(spec, spec.jobs[0]?.id ?? '', { isCached: false, isFound: false })

/** Moving any control takes back a wrong answer. */
export const moveMeter = (
  state: MeterState,
  moved: MeterState['moved'],
  change: Partial<
    Pick<MeterState, 'place' | 'months' | 'fresh' | 'answer' | 'isCached'>
  >,
): MeterState => ({ ...state, ...change, moved, isWrong: false })

export const poseOf = (spec: CostMeterSpec, state: MeterState): Pose => ({
  requests: state.place * spec.volume.step,
  months: state.months,
  repeated: jobOf(spec, state.jobId).repeated ?? 0,
  fresh: state.fresh,
  answer: state.answer,
  cache: state.isCached ? 1 : 0,
})

const between = (from: number, to: number, share: number): number =>
  from + (to - from) * share

export const poseBetween = (from: Pose, to: Pose, share: number): Pose => ({
  requests: between(from.requests, to.requests, share),
  months: between(from.months, to.months, share),
  repeated: between(from.repeated, to.repeated, share),
  fresh: between(from.fresh, to.fresh, share),
  answer: between(from.answer, to.answer, share),
  cache: between(from.cache, to.cache, share),
})

/** One request at a pose. Halfway to the cache, it costs halfway. */
export const requestAt = (spec: CostMeterSpec, pose: Pose) => {
  const price = spec.tokens?.price ?? { input: 0, cached: 0, output: 0 }
  const cached = between(price.input, price.cached, pose.cache)
  return requestCost({ ...price, cached }, { ...pose, isCached: true })
}

export const priceAt = (spec: CostMeterSpec, pose: Pose): RequestPrice => ({
  now: requestAt(spec, pose).total,
  full: requestAt(spec, { ...pose, cache: 0 }).total,
})

/** The plans of the lab, as one job finds them. */
export const waysOf = ({ plans }: CostMeterSpec, job: Job): Way[] =>
  plans.map((plan, index) => {
    const { letter, dash } = WAYS[index] ?? WAYS[0]
    const isLate = plan.isDelayed === true && job.isLive
    return { ...plan, letter, dash, isLate }
  })

export const compareWays = (
  spec: CostMeterSpec,
  state: MeterState,
): Comparison => {
  const job = jobOf(spec, state.jobId)
  const pose = poseOf(spec, state)
  const { requests, months } = pose
  const request = priceAt(spec, pose)
  const costOf = (plan: Plan, volume = requests) =>
    planCost(plan, volume, months, request)
  // The one that grows less goes first in a tie: it wins from there on.
  const slopeOf = (plan: Plan) => costOf(plan, 1) - costOf(plan, 0)
  const ways = waysOf(spec, job)
  const running = ways.filter(({ isLate }) => !isLate)
  const goalAt = running.findIndex(({ id }) => id === spec.goal)
  const goal = ways.find(({ id }) => id === spec.goal) ?? ways[0]
  if (!goal) throw new Error('The lab has no plan')
  const offers = running
    .map((way) => ({ way, cost: costOf(way) }))
    .sort((a, b) =>
      Math.abs(a.cost - b.cost) <= 0.005
        ? slopeOf(a.way) - slopeOf(b.way)
        : a.cost - b.cost,
    )
  const costs = offers.map(({ cost }) => cost)
  const cheapest = offers
    .filter((_, at) => isCheapest(costs, at))
    .map(({ way }) => way)
    .reverse()
  return {
    job,
    requests,
    request,
    offers,
    late: ways
      .filter(({ isLate }) => isLate)
      .map((way) => ({ way, cost: costOf(way) })),
    cheapest,
    goal,
    win: firstWin(volumeStops(spec.volume), running, goalAt, months, request),
    isGoalCheapest: cheapest.some(({ id }) => id === goal.id),
  }
}

/** Only the button answers, so passing over the place does not. */
export const answerMeter = (
  spec: CostMeterSpec,
  state: MeterState,
): MeterState => {
  const { win, requests } = compareWays(spec, state)
  return win === requests
    ? { ...state, isFound: true, isWrong: false }
    : { ...state, isWrong: true }
}

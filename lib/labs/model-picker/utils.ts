import { nextLeft } from '@/lib/labs/cases'
import { BAR_INSET, UNTOUCHED } from '@/lib/labs/model-picker/constants'
import type {
  Bar,
  BarFrame,
  Candidate,
  Job,
  JobState,
  Load,
  Needs,
  Pace,
  PickerState,
  Reason,
  Scene,
  Switchable,
  Verdict,
} from '@/lib/labs/model-picker/types'
import type { ModelPickerSpec } from '@/lib/labs/schema'

/** Everything that rules a candidate out, in the order the lab lists it. */
export const ruledOut = (
  candidate: Candidate,
  { features, quality, context, seconds }: Needs,
): Reason[] => [
  ...features
    .filter((feature) => !candidate.has.includes(feature))
    .map((feature): Reason => ({ kind: 'feature', feature })),
  ...(context !== undefined && (candidate.context ?? 0) < context
    ? [{ kind: 'context' } as const]
    : []),
  ...(seconds !== undefined && (candidate.seconds ?? Infinity) > seconds
    ? [{ kind: 'seconds' } as const]
    : []),
  ...(candidate.quality < quality ? [{ kind: 'quality' } as const] : []),
]

/** A month of work: dollars when there are prices, energy units when not. */
export const monthOf = (
  { price, energy = 0 }: Candidate,
  { requests, fresh = 0, repeated = 0, answer = 0 }: Load,
  isCached: boolean,
): number =>
  price
    ? (requests *
        (fresh * price.input +
          repeated * (isCached ? (price.cached ?? price.input) : price.input) +
          answer * price.output)) /
      1_000_000
    : (requests / 1000) * energy

export const paceOf = ({ requests }: Load): Pace =>
  requests === 1 ? 'once' : 'month'

/** True when a cache would make some bar of this job shorter. */
export const canCache = (
  candidates: readonly Candidate[],
  load: Load,
): boolean =>
  (load.repeated ?? 0) > 0 &&
  candidates.some(({ price }) => price?.cached !== undefined)

/** The rows of the drawing: the highest quality first. */
export const byQuality = (candidates: readonly Candidate[]): Candidate[] =>
  candidates.toSorted((one, other) => other.quality - one.quality)

const isSame = (one: Reason, other: Reason): boolean =>
  one.kind === 'feature' && other.kind === 'feature'
    ? one.feature === other.feature
    : one.kind === other.kind

const includesReason = (reasons: readonly Reason[], reason: Reason): boolean =>
  reasons.some((each) => isSame(each, reason))

/** What the reader asks for, with the numbers the job gives for each limit. */
export const needsOf = (
  { needs }: Job,
  { features, limits, quality }: JobState,
): Needs => ({
  features,
  quality,
  ...(limits.includes('context') ? { context: needs.context } : {}),
  ...(limits.includes('seconds') ? { seconds: needs.seconds } : {}),
})

/**
 * An answer counts against what the job needs, also when the reader forgot to
 * ask for it. A need the reader did ask for is the first one to name.
 */
export const judge = (
  candidates: readonly Candidate[],
  job: Job,
  state: JobState,
  choice: Candidate,
): Verdict => {
  const month = (item: Candidate) => monthOf(item, job.load, state.isCached)
  const isOtherLower = candidates.some(
    (item) =>
      ruledOut(item, job.needs).length === 0 && month(item) < month(choice),
  )
  const reasons = ruledOut(choice, job.needs)
  const asked = ruledOut(choice, needsOf(job, state))
  const reason =
    reasons.find((each) => includesReason(asked, each)) ?? reasons[0]
  if (reason) return { kind: 'breaks', reason, isLower: !isOtherLower }
  return { kind: isOtherLower ? 'higher' : 'right' }
}

export const startPicker = ({ jobs }: ModelPickerSpec): PickerState => ({
  jobId: jobs[0]?.id ?? '',
  jobs: {},
  solved: [],
})

export const currentJob = (state: PickerState): JobState =>
  state.jobs[state.jobId] ?? UNTOUCHED

export const chooseJob = (state: PickerState, jobId: string): PickerState => ({
  ...state,
  jobId,
})

/** Any change takes the answer off the screen. A solved job stays solved. */
const changeJob = (
  state: PickerState,
  change: Partial<JobState>,
): PickerState => ({
  ...state,
  jobs: {
    ...state.jobs,
    [state.jobId]: { ...currentJob(state), isAnswered: false, ...change },
  },
})

const toggled = <Item>(items: readonly Item[], item: Item): Item[] =>
  items.includes(item)
    ? items.filter((each) => each !== item)
    : [...items, item]

export const toggleNeed = (
  state: PickerState,
  need: Switchable,
): PickerState => {
  const { features, limits } = currentJob(state)
  return changeJob(
    state,
    need.kind === 'feature'
      ? { features: toggled(features, need.feature) }
      : { limits: toggled(limits, need.kind) },
  )
}

export const askQuality = (state: PickerState, quality: number): PickerState =>
  changeJob(state, { quality })

export const switchCache = (
  state: PickerState,
  isCached: boolean,
): PickerState => changeJob(state, { isCached })

export const chooseCandidate = (
  state: PickerState,
  choice: string,
): PickerState => changeJob(state, { choice })

/** Gives the chosen candidate as the answer. */
export const answerJob = (
  spec: ModelPickerSpec,
  state: PickerState,
): PickerState => {
  const job = spec.jobs.find(({ id }) => id === state.jobId)
  const current = currentJob(state)
  const choice = spec.candidates.find(({ id }) => id === current.choice)
  if (!job || !choice) return state
  const isSolved =
    !state.solved.includes(job.id) &&
    judge(spec.candidates, job, current, choice).kind === 'right'
  return {
    ...changeJob(state, { isAnswered: true }),
    solved: isSolved ? [...state.solved, job.id] : state.solved,
  }
}

/** The next job with no right answer yet. */
export const nextJob = (
  { jobs }: ModelPickerSpec,
  { jobId, solved }: PickerState,
): string | null => nextLeft(jobs, jobId, ({ id }) => solved.includes(id))

/** Who is in and who is out, and what the answer on screen is worth. */
export const setScene = (spec: ModelPickerSpec, state: PickerState): Scene => {
  const job = spec.jobs.find(({ id }) => id === state.jobId)
  if (!job) throw new Error(`There is no job called ${state.jobId}`)
  const current = currentJob(state)
  const asked = needsOf(job, current)
  const candidates = byQuality(spec.candidates)
  const isIn = (item: Candidate) => ruledOut(item, asked).length === 0
  const choice = candidates.find(({ id }) => id === current.choice) ?? null
  return {
    spec,
    job,
    current,
    asked,
    candidates,
    left: candidates.filter(isIn),
    out: candidates.filter((item) => !isIn(item)),
    choice,
    verdict:
      choice && current.isAnswered
        ? judge(candidates, job, current, choice)
        : null,
  }
}

/** A bar to scale, inside its frame with its stroke. */
export const placeBar = (
  share: number,
  { width, height, minWidth }: BarFrame,
): Bar => ({
  width: Math.max(share * width, minWidth) - 2 * BAR_INSET,
  height: height - 2 * BAR_INSET,
})

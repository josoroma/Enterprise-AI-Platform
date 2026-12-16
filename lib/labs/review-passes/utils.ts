import type { ReviewPassesSpec } from '@/lib/labs/review-passes/schema'
import type {
  Attention,
  Choice,
  Outcome,
  Problem,
  Reason,
  Review,
  ReviewState,
} from '@/lib/labs/review-passes/types'

/**
 * How closely a single pass reads the file at a place in the list: the first
 * and the last ones well, and the ones in the middle badly.
 */
export const attentionAt = (index: number, total: number): Attention => {
  const share = total > 1 ? index / (total - 1) : 0
  if (share < 0.22 || share > 0.9) return 'close'
  return share < 0.34 || share > 0.8 ? 'partial' : 'skimmed'
}

const isSinglePass = ({ way }: Choice): boolean =>
  way === 'all' || way === 'bigger'

const ORDER = ['skimmed', 'partial', 'close'] as const

/** Why a close reading finds each kind of problem. */
const CLOSE_REASON: Record<Problem['kind'], Reason> = {
  local: 'read',
  twin: 'agrees',
  between: 'read',
  assumed: 'questioned',
}

const judge = (
  problem: Problem,
  choice: Choice,
  attentionOf: (file: string) => Attention,
): Outcome => {
  const { kind, files } = problem
  const [first = ''] = files
  const rank = (file: string) => ORDER.indexOf(attentionOf(file))
  const dimmest = files.toSorted((a, b) => rank(a) - rank(b))[0] ?? first
  const missed = (reason: Reason, file = dimmest): Outcome => ({
    problem,
    isFound: false,
    reason,
    file,
  })
  if (kind === 'between' && choice.way === 'both')
    return { problem, isFound: true, reason: 'compared', file: first }
  if (kind === 'between' && choice.way === 'files') return missed('apart')
  const read = files.filter((file) => attentionOf(file) === 'close')
  if (read.length < files.length)
    return kind === 'twin' && read[0]
      ? missed('split', read[0])
      : missed('skimmed')
  return kind === 'assumed' && choice.reviewer !== 'new'
    ? missed('assumed')
    : {
        problem,
        isFound: true,
        reason: CLOSE_REASON[kind],
        file: first,
      }
}

/** What a review reads, and what it finds. */
export const review = (
  { files, problems }: ReviewPassesSpec,
  choice: Choice,
): Review => {
  const attention = files.map((_, index) =>
    isSinglePass(choice) ? attentionAt(index, files.length) : 'close',
  )
  const outcomes = problems.map((problem) =>
    judge(problem, choice, (file) => attention[files.indexOf(file)] ?? 'close'),
  )
  const found = outcomes.filter(({ isFound }) => isFound).length
  return {
    attention,
    passes: isSinglePass(choice)
      ? 1
      : files.length + Number(choice.way === 'both'),
    outcomes,
    found,
    isComplete: found === outcomes.length,
  }
}

/** One pass, by whoever wrote the code: what the lessons' people do today. */
export const startReview = (): ReviewState => ({
  way: 'all',
  reviewer: 'author',
  runs: 0,
  isMet: false,
})

export const choose = (
  spec: ReviewPassesSpec,
  state: ReviewState,
  change: Partial<Choice>,
): ReviewState => {
  const choice = { way: state.way, reviewer: state.reviewer, ...change }
  return {
    ...choice,
    runs: state.runs + 1,
    isMet: state.isMet || review(spec, choice).isComplete,
  }
}

export const isAtStart = ({ way, reviewer, isMet }: ReviewState): boolean =>
  way === 'all' && reviewer === 'author' && !isMet

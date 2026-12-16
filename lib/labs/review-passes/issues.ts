import { REVIEWERS } from '@/lib/labs/review-passes/constants'
import type { ReviewPassesSpec } from '@/lib/labs/review-passes/schema'
import type { Choice, Outcome } from '@/lib/labs/review-passes/types'
import { review, startReview } from '@/lib/labs/review-passes/utils'
import { unmet } from '@/lib/labs/rules'

/** Every review the reader can ask for. */
export const everyChoice = ({
  ways,
  assumption,
}: ReviewPassesSpec): Choice[] => {
  const reviewers = assumption ? REVIEWERS : (['author'] as const)
  return ways.flatMap((way) => reviewers.map((reviewer) => ({ way, reviewer })))
}

const missedBy = (spec: ReviewPassesSpec, choice: Choice): Outcome[] =>
  review(spec, choice).outcomes.filter(({ isFound }) => !isFound)

export const reviewPassesIssues = (spec: ReviewPassesSpec): string[] => {
  const start = startReview()
  const best = spec.assumption ? 'new' : 'author'
  const today = review(spec, start)
  const single = missedBy(spec, { way: 'all', reviewer: best })
  return unmet([
    [!today.isComplete, 'The first review misses something'],
    [today.found > 0, 'The first review finds something'],
    [
      everyChoice(spec).filter((choice) => review(spec, choice).isComplete)
        .length === 1,
      'One review finds everything, and no other does',
    ],
    [
      single.some(({ problem }) => problem.kind === 'local') &&
        single.some(({ problem }) => problem.kind === 'between'),
      'A single pass misses a problem in one file and one between two',
    ],
    [
      missedBy(spec, { way: 'files', reviewer: best }).every(
        ({ problem }) => problem.kind === 'between',
      ),
      'One pass per file misses only what is between files',
    ],
    [
      single.every(
        ({ reason, file }) =>
          reason !== 'skimmed' ||
          today.attention[spec.files.indexOf(file)] === 'skimmed',
      ),
      'What a single pass misses is in a file it skims',
    ],
    [
      today.outcomes.every(
        ({ problem, reason }) => problem.kind !== 'twin' || reason === 'split',
      ),
      'A twin has one file read closely and one that is not',
    ],
    [
      today.outcomes.every(
        ({ problem, reason }) =>
          problem.kind !== 'assumed' || reason === 'assumed',
      ),
      'The assumption is in a file that a single pass reads closely',
    ],
  ])
}

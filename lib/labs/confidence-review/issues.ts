import { ENOUGH, FRAMES } from '@/lib/labs/confidence-review/constants'
import { reachOf } from '@/lib/labs/confidence-review/plot'
import type { ConfidenceReviewSpec } from '@/lib/labs/confidence-review/schema'
import type { ReviewState } from '@/lib/labs/confidence-review/types'
import {
  chooseSample,
  drawRandom,
  marksOf,
  runReview,
  sampleSize,
  startReview,
  THRESHOLDS,
} from '@/lib/labs/confidence-review/utils'
import { allChoices, unmet } from '@/lib/labs/rules'
import { formatPercent } from '@/lib/format/utils'

/** Every set of thresholds that meets the goal, one for each group. */
export const solutions = (spec: ConfidenceReviewSpec): ReviewState[] =>
  allChoices(
    spec.groups.map(({ id }) => ({ id, states: THRESHOLDS.map(String) })),
  )
    .map((choices): ReviewState => ({
      ...startReview(spec),
      sample: 'each',
      reach: 'own',
      own: Object.fromEntries(
        Object.entries(choices).map(([id, value]) => [id, Number(value)]),
      ),
    }))
    .filter((state) => runReview(spec, state).isMet)

export const confidenceReviewIssues = (
  spec: ConfidenceReviewSpec,
): string[] => {
  const start = startReview(spec)
  const before = runReview(spec, start)
  const looked = runReview(spec, chooseSample(start, 'each'))
  const drawn = spec.groups.map((group) => drawRandom(spec, group))
  const failsAt = (threshold: number) =>
    runReview(spec, {
      ...start,
      sample: 'each',
      shared: threshold,
    }).groups.filter(({ tone }) => tone === 'bad')
  return unmet([
    [
      drawn.reduce((sum, { length }) => sum + length, 0) === sampleSize(spec),
      'The sample of everything is as large as the other one',
    ],
    [
      drawn.filter(({ length }) => length < ENOUGH).length === 1,
      'The sample of everything barely reaches one group, and only one',
    ],
    [
      !before.isOver && before.groups.every(({ tone }) => tone !== 'bad'),
      'Everything looks fine at the start',
    ],
    [
      formatPercent(before.average) === formatPercent(looked.average),
      'Both samples give the same average',
    ],
    [
      looked.groups.some(
        ({ tone }, index) =>
          tone === 'bad' && (drawn[index]?.length ?? ENOUGH) < ENOUGH,
      ),
      'The sample of each group finds that the hidden one fails',
    ],
    [
      THRESHOLDS.every(
        (shared) =>
          !runReview(spec, { ...start, sample: 'each', shared }).isMet,
      ),
      'No single threshold meets the goal',
    ],
    [solutions(spec).length > 0, 'A threshold for each group meets the goal'],
    [
      THRESHOLDS.every((threshold) =>
        failsAt(threshold).every(({ group }) => group.harm !== undefined),
      ),
      'Every group that can fail says what happens then',
    ],
    [
      Object.values(FRAMES).every((frame) =>
        [...drawn, ...spec.groups.map(marksOf)].every((marks) => {
          const { up, down } = reachOf(frame, marks)
          return up <= frame.up && down <= frame.down
        }),
      ),
      'Every pile of marks fits in the drawing',
    ],
  ])
}

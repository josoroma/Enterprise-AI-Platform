import type { BatchPlannerSpec } from '@/lib/labs/batch-planner/schema'
import type { Plan } from '@/lib/labs/batch-planner/types'
import { judge, longestOf } from '@/lib/labs/batch-planner/utils'
import { unmet } from '@/lib/labs/rules'

/** Every way a reader can send a job. */
export const everyPlan = ({ intervals, start }: BatchPlannerSpec): Plan[] => [
  { way: 'direct', interval: start },
  ...intervals.map((interval) => ({ way: 'batch' as const, interval })),
]

export const batchPlannerIssues = (spec: BatchPlannerSpec): string[] => {
  const { cases, start } = spec
  const best = cases.map((item) => longestOf(spec, item))
  const inBatches = best.filter((interval) => interval !== null)
  return [
    ...unmet([
      [
        new Set(inBatches).size > 1,
        'Two jobs go in batches, at different intervals',
      ],
      [best.includes(null), 'No interval is short enough for some job'],
    ]),
    ...cases.flatMap((item) =>
      unmet([
        [
          judge(spec, item, { way: 'batch', interval: start }).tone === 'bad',
          `${item.id}: it is late at the start`,
        ],
        [
          everyPlan(spec).filter(
            (plan) => judge(spec, item, plan).tone === 'good',
          ).length === 1,
          `${item.id}: one way is the best`,
        ],
      ]),
    ),
  ]
}

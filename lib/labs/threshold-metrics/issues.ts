import { onlyLowest, unmet } from '@/lib/labs/rules'
import type { ThresholdMetricsSpec } from '@/lib/labs/schema'
import { THRESHOLDS } from '@/lib/labs/threshold-metrics/constants'
import { measure, measurePaper } from '@/lib/labs/threshold-metrics/utils'

export const thresholdMetricsIssues = ({
  hits,
  others,
  costs,
  start,
}: ThresholdMetricsSpec): string[] => {
  const cases = { hits, others }
  const all = THRESHOLDS.map((tenths) => measure(cases, costs, tenths))
  const cheapest = onlyLowest(all.map(({ cost }) => cost))
  const best = cheapest === undefined ? undefined : all[cheapest]
  const paper = measurePaper(cases, costs)
  return unmet([
    [
      cheapest !== undefined && THRESHOLDS[cheapest] !== start,
      'One threshold costs least, and the line does not start there',
    ],
    [
      best !== undefined &&
        best.accuracy < paper.accuracy &&
        best.cost < paper.cost,
      'At the cheapest threshold, accuracy is below the paper and so is the cost',
    ],
  ])
}

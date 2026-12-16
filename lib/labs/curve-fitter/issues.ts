import { COMPLEXITIES } from '@/lib/labs/curve-fitter/constants'
import { judgeFit, missByComplexity } from '@/lib/labs/curve-fitter/utils'
import { onlyLowest, unmet } from '@/lib/labs/rules'
import type { CurveFitterSpec } from '@/lib/labs/schema'

export const curveFitterIssues = ({
  axes,
  known,
  fresh,
}: CurveFitterSpec): string[] => {
  const misses = missByComplexity(known, fresh, axes.x)
  const best = onlyLowest(misses.map((miss) => miss.fresh))
  return unmet([
    [
      best !== undefined && best > 0 && best < COMPLEXITIES.length - 1,
      'One complexity, neither the first nor the last, has the lowest error on the fresh points',
    ],
    [
      judgeFit(misses, COMPLEXITIES.length) === 'memorized' &&
        (misses.at(-1)?.known ?? 0) < (misses[best ?? 0]?.known ?? 0),
      'The last complexity is the closest to the known points and far from the fresh ones',
    ],
  ])
}

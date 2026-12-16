import { describe, expect, it } from 'vitest'

import { thresholdMetricsIssues } from '@/lib/labs/threshold-metrics/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('threshold-metrics', 'model-metrics')

describe('thresholdMetricsIssues', () => {
  it('reports a line that starts on the answer', () => {
    expect(thresholdMetricsIssues({ ...spec, start: 3 })).toEqual([
      'One threshold costs least, and the line does not start there',
    ])
  })

  it('reports costs that reward never warning', () => {
    const costs = { ...spec.costs, perAlert: 9000 }
    expect(thresholdMetricsIssues({ ...spec, costs })).toContain(
      'At the cheapest threshold, accuracy is below the paper and so is the cost',
    )
  })
})

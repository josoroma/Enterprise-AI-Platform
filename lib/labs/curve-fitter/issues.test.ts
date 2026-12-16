import { describe, expect, it } from 'vitest'

import { curveFitterIssues } from '@/lib/labs/curve-fitter/issues'
import { labSample } from '@/lib/testing/lab-sample'

describe('curveFitterIssues', () => {
  it('reports fresh points that reward memorizing', () => {
    const spec = labSample('curve-fitter', 'training-inference-and-fit')
    expect(curveFitterIssues({ ...spec, fresh: spec.known })).toEqual([
      'One complexity, neither the first nor the last, has the lowest error on the fresh points',
      'The last complexity is the closest to the known points and far from the fresh ones',
    ])
  })
})

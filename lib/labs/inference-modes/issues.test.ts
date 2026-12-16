import { describe, expect, it } from 'vitest'

import { inferenceModesIssues } from '@/lib/labs/inference-modes/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('inference-modes', 'running-a-model')

describe('inferenceModesIssues', () => {
  it('reports jobs that can all wait', () => {
    const jobs = spec.jobs.map((job) => ({ ...job, patience: 86_400 }))
    expect(inferenceModesIssues({ ...spec, jobs })).toContain(
      'The jobs have three different best ways or more',
    )
  })

  it('reports a job nothing answers in time', () => {
    const jobs = spec.jobs.map((job) => ({ ...job, patience: 0 }))
    expect(inferenceModesIssues({ ...spec, jobs })).toContain(
      'For every job, one way arrives in time and costs less than the others',
    )
  })
})

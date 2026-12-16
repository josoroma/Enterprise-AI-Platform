import { describe, expect, it } from 'vitest'

import { modelPickerIssues } from '@/lib/labs/model-picker/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('model-picker', 'legal-risks-and-model-choice')

describe('modelPickerIssues', () => {
  it('reports a tie', () => {
    const candidates = spec.candidates.map((item) => ({ ...item, energy: 3 }))
    expect(modelPickerIssues({ ...spec, candidates })).toContain(
      'In every job someone is ruled out, and one of the rest has the lowest bar, with or without the cache',
    )
  })

  it('reports jobs where the lowest bar always wins', () => {
    const candidates = spec.candidates.filter(
      ({ id }) => id !== 'research' && id !== 'small',
    )
    const jobs = spec.jobs.map((job) => ({
      ...job,
      needs: { ...job.needs, quality: 92 },
    }))
    expect(modelPickerIssues({ ...spec, candidates, jobs })).toEqual([
      'In some job the lowest bar of all belongs to a candidate that is ruled out',
    ])
  })
})

import { describe, expect, it } from 'vitest'

import { datasetCuratorIssues } from '@/lib/labs/dataset-curator/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('dataset-curator', 'training-and-fine-tuning')

describe('datasetCuratorIssues', () => {
  it('reports a set with nothing to curate', () => {
    const examples = spec.examples.filter(({ problem }) => !problem)
    const tests = spec.tests.filter(({ topic }) => topic !== 'stitches')
    expect(datasetCuratorIssues({ ...spec, examples, tests })).toEqual([
      'With every example kept as it is, some test fails',
    ])
  })

  it('reports a test no example can teach', () => {
    const examples = spec.examples.filter(({ id }) => id !== 'hoop')
    expect(datasetCuratorIssues({ ...spec, examples })).toEqual([
      'Keeping, fixing and removing as their problems ask makes every test right',
    ])
  })
})

import { describe, expect, it } from 'vitest'

import { decisionExplainerIssues } from '@/lib/labs/decision-explainer/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('decision-explainer', 'transparency-and-explainability')

describe('decisionExplainerIssues', () => {
  it.each([
    [60, 'Exactly one change is enough on its own'],
    [40, 'Exactly one change is enough on its own'],
    [30, 'The score starts above 0 and below the threshold'],
  ])('reports a threshold of %i', (threshold, message) => {
    expect(decisionExplainerIssues({ ...spec, threshold })).toContain(message)
  })

  it('reports a change that could not raise the score', () => {
    const inputs = spec.inputs.map((input) =>
      input.id === 'plot' && input.kind === 'number'
        ? { ...input, value: input.max }
        : input,
    )
    expect(decisionExplainerIssues({ ...spec, inputs })).toContain(
      'Everything the person can change could raise the score',
    )
  })
})

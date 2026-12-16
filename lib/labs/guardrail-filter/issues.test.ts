import { describe, expect, it } from 'vitest'

import { guardrailFilterIssues } from '@/lib/labs/guardrail-filter/issues'
import { labSample } from '@/lib/testing/lab-sample'

describe('guardrailFilterIssues', () => {
  it('reports a filter whose strictest level bothers nobody', () => {
    const spec = labSample('guardrail-filter', 'prompt-risks')
    const messages = spec.messages.filter(({ id }) => id !== 'three')
    expect(guardrailFilterIssues({ ...spec, messages })).toEqual([
      'For a filter with levels, doing nothing lets something bad through and the strictest level stops somebody honest',
    ])
  })

  it('reports an honest message that looks like the worst ones', () => {
    const spec = labSample('guardrail-filter', 'responsible-ai-features')
    const messages = spec.messages.map((item) =>
      item.id === 'hours'
        ? { ...item, found: { content: 'high' as const } }
        : item,
    )
    expect(guardrailFilterIssues({ ...spec, messages })).toEqual([
      'It does not start solved, and some setting solves it',
    ])
  })

  it('reports a secret that does no harm', () => {
    const spec = labSample('guardrail-filter', 'prompt-risks')
    const messages = spec.messages.filter(({ side }) => side !== 'tool')
    expect(guardrailFilterIssues({ ...spec, messages })).toEqual([
      'With the secret in the prompt, no setting is enough',
    ])
  })
})

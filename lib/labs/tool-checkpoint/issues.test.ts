import { describe, expect, it } from 'vitest'

import { toolCheckpointIssues } from '@/lib/labs/tool-checkpoint/issues'
import type { GuardRule } from '@/lib/labs/tool-checkpoint/types'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('tool-checkpoint', 'enforced-steps')

const withRule = (changes: Partial<GuardRule>) => ({
  ...spec,
  rules: spec.rules.map((rule) =>
    rule.kind === 'guard' ? { ...rule, ...changes } : rule,
  ),
})

describe('toolCheckpointIssues', () => {
  it.each(['enforced-steps', 'agent-hooks'])('finds none in %s', (lesson) => {
    expect(toolCheckpointIssues(labSample('tool-checkpoint', lesson))).toEqual(
      [],
    )
  })

  it('reports a prompt that does not help', () => {
    expect(
      toolCheckpointIssues(withRule({ follows: { none: 0.5, prompt: 0.5 } })),
    ).toEqual([
      'verified: In the first batches, the prompt helps and some still get past it',
    ])
  })

  it('reports a prompt that never fails', () => {
    expect(
      toolCheckpointIssues(withRule({ follows: { none: 0.5, prompt: 1 } })),
    ).toContain(
      'verified: In the first batches, the prompt helps and some still get past it',
    )
  })

  it('reports a bare message that is always enough', () => {
    expect(toolCheckpointIssues(withRule({ guesses: 1 }))).toEqual([
      'verified: A bare message leaves somebody with no way on, and a clear one nobody',
    ])
  })
})

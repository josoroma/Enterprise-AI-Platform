import { describe, expect, it } from 'vitest'

import { ToolCheckpointSpecSchema } from '@/lib/labs/tool-checkpoint/schema'
import type { GuardRule } from '@/lib/labs/tool-checkpoint/types'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('tool-checkpoint', 'enforced-steps')

const problems = (changes: Partial<GuardRule>): string[] => {
  const rules = spec.rules.map((rule) =>
    rule.kind === 'guard' ? { ...rule, ...changes } : rule,
  )
  const { error } = ToolCheckpointSpecSchema.safeParse({ ...spec, rules })
  return error?.issues.map(({ message }) => message) ?? []
}

describe('ToolCheckpointSpecSchema', () => {
  it('takes the settings of a lesson', () => {
    expect(problems({})).toEqual([])
  })

  it('asks the clear message for the name of the next tool', () => {
    const clear = { es: 'Falta verificar.', en: 'Verify first.' }
    expect(problems({ message: { bare: clear, clear } })).toEqual([
      'The clear message names the tool that comes next',
    ])
  })

  it('takes no prompt for a guarantee, nor for a step back', () => {
    expect(problems({ follows: { none: 0.5, prompt: 1 } })).toEqual([
      'A rule in the prompt is not a guarantee',
    ])
    expect(problems({ follows: { none: 0.5, prompt: 0.4 } })).toEqual([
      'Writing the rule in the prompt never makes it worse',
    ])
  })

  it('rejects two rules with one id', () => {
    const [rule] = spec.rules
    const { error } = ToolCheckpointSpecSchema.safeParse({
      ...spec,
      rules: [rule, rule],
    })
    expect(error?.issues[0]?.message).toBe('Each rule has an id of its own')
  })
})

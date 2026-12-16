import { describe, expect, it } from 'vitest'

import {
  answerAtStart,
  valueCalculatorIssues,
} from '@/lib/labs/value-calculator/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('value-calculator', 'genai-for-business')

describe('valueCalculatorIssues', () => {
  it('reports a slider that starts on the answer', () => {
    const solved = answerAtStart(spec) ?? 0
    expect(solved).toBe(62)
    const options = spec.options.map((option) =>
      option.id === spec.goal ? { ...option, solved } : option,
    )
    expect(valueCalculatorIssues({ ...spec, options })).toEqual([
      'The slider does not start on the answer',
    ])
  })

  it('reports an option that costs too much to ever win', () => {
    const options = spec.options.map((option) =>
      option.id === spec.goal ? { ...option, monthly: 90_000 } : option,
    )
    expect(valueCalculatorIssues({ ...spec, options })).toEqual([
      'The option loses with nothing solved and wins from some share on',
    ])
  })
})

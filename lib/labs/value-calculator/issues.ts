import { unmet } from '@/lib/labs/rules'
import type { ValueCalculatorSpec } from '@/lib/labs/schema'
import {
  answerOf,
  goalOption,
  startMonth,
} from '@/lib/labs/value-calculator/utils'

/** The share the reader looks for, with the other sliders as they open. */
export const answerAtStart = (spec: ValueCalculatorSpec): number | undefined =>
  answerOf(spec, startMonth(spec))

export const valueCalculatorIssues = (spec: ValueCalculatorSpec): string[] => {
  const answer = answerAtStart(spec)
  return unmet([
    [
      answer !== undefined && answer > 0,
      'The option loses with nothing solved and wins from some share on',
    ],
    [
      answer !== goalOption(spec).solved,
      'The slider does not start on the answer',
    ],
  ])
}

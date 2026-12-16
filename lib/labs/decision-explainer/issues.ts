import { highestScore, scoreOf } from '@/lib/labs/decision-explainer/utils'
import { unmet } from '@/lib/labs/rules'
import type { DecisionExplainerSpec } from '@/lib/labs/schema'

export const decisionExplainerIssues = ({
  threshold,
  inputs,
}: DecisionExplainerSpec): string[] => {
  const start = scoreOf(inputs, {})
  /** The best score when only one input changes. */
  const alone = inputs
    .filter(({ canChange }) => canChange)
    .map(({ id }) =>
      highestScore(
        inputs.map((input) => ({ ...input, canChange: input.id === id })),
      ),
    )
  return unmet([
    [
      start > 0 && start < threshold,
      'The score starts above 0 and below the threshold',
    ],
    [
      alone.every((score) => score > start),
      'Everything the person can change could raise the score',
    ],
    [
      alone.filter((score) => score >= threshold).length === 1,
      'Exactly one change is enough on its own',
    ],
  ])
}

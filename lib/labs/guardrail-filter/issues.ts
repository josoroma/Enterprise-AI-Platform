import { LEVELS } from '@/lib/labs/guardrail-filter/constants'
import { everySetting, isAsWanted } from '@/lib/labs/guardrail-filter/utils'
import { unmet } from '@/lib/labs/rules'
import type { GuardrailFilterSpec } from '@/lib/labs/schema'

export const guardrailFilterIssues = ({
  filters,
  messages,
  secret,
}: GuardrailFilterSpec): string[] => {
  const settings = everySetting(filters)
  const isDone = (choices: Record<string, string>, isSecretIn: boolean) =>
    messages.every((item) => isAsWanted(filters, item, choices, isSecretIn))
  const idle = Object.fromEntries(
    filters.map(({ id, kind }) => [id, LEVELS[kind][0]]),
  )
  const solutions = settings.filter((choices) => isDone(choices, false))
  return unmet([
    [
      !isDone(idle, secret !== undefined) && solutions.length > 0,
      'It does not start solved, and some setting solves it',
    ],
    [
      filters.every(
        ({ id, kind }) =>
          (kind !== 'strength' && kind !== 'topic') ||
          solutions.every(
            (choices) =>
              choices[id] !== LEVELS[kind][0] &&
              choices[id] !== LEVELS[kind].at(-1),
          ),
      ),
      'For a filter with levels, doing nothing lets something bad through and the strictest level stops somebody honest',
    ],
    [
      !secret || settings.every((choices) => !isDone(choices, true)),
      'With the secret in the prompt, no setting is enough',
    ],
  ])
}

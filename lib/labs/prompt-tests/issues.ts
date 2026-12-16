import { OFF } from '@/lib/labs/constants'
import { isGood, nothingAdded, passes } from '@/lib/labs/prompt-tests/utils'
import { allChoices, type Choices, unmet } from '@/lib/labs/rules'
import type { PromptTestsSpec } from '@/lib/labs/schema'

export const promptTestsIssues = (spec: PromptTestsSpec): string[] => {
  const { changes, cases, versions } = spec
  const controls = changes.map(({ id, options }) => ({
    id,
    states: [OFF, ...options.map((option) => option.id)],
  }))
  const none = nothingAdded(changes)
  const published = (versions?.published ?? []).map(({ choices }) => ({
    ...none,
    ...choices,
  }))
  const passesAll = (choices: Choices) =>
    cases.every((item) => passes(item, choices))
  return unmet([
    [
      !isGood(spec, none) && !isGood(spec, published.at(-1) ?? none),
      'The prompt the lab opens with does not pass everything',
    ],
    [
      allChoices(controls).some((choices) => isGood(spec, choices)),
      'Some combination of changes passes everything',
    ],
    [
      !versions || published.some(passesAll),
      'An earlier version passes every case, so there is one to go back to',
    ],
  ])
}

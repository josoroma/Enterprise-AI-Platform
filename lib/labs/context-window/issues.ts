import { NOTHING_ON } from '@/lib/labs/context-window/constants'
import type { ContextWindowSpec } from '@/lib/labs/context-window/schema'
import {
  apartBlocks,
  everyChoice,
  fateAt,
  firstTrouble,
  listControls,
  listFacts,
  meetsGoal,
  runRequests,
  sumTokens,
} from '@/lib/labs/context-window/utils'
import { unmet } from '@/lib/labs/rules'

export const contextWindowIssues = (spec: ContextWindowSpec): string[] => {
  const last = spec.turns.length - 1
  const runs = everyChoice(spec).map((choices) => {
    const requests = runRequests(spec, choices)
    return {
      choices,
      requests,
      isGood: meetsGoal(spec, choices, last),
      fates: listFacts(spec).map((fact) =>
        fateAt(spec, choices, requests, fact, last),
      ),
    }
  })
  const good = runs.filter(({ isGood }) => isGood)
  return unmet([
    [
      !meetsGoal(spec, NOTHING_ON, last) && !meetsGoal(spec, NOTHING_ON, 0),
      'With nothing chosen, the challenge is not met',
    ],
    [good.length === 1, 'One combination meets the challenge'],
    [
      good.every(({ choices }) =>
        listControls(spec).every((id) =>
          id === 'history' ? choices.history !== 'all' : choices[id],
        ),
      ),
      'The challenge needs every control',
    ],
    [
      firstTrouble(runRequests(spec, NOTHING_ON)) > 0,
      'With nothing chosen, the window fills after the first turn',
    ],
    [
      runs.every(
        ({ choices, requests }) =>
          sumTokens(apartBlocks(spec, choices)) <= spec.capacity &&
          requests.every(
            ({ event, total }) => event === 'over' || total <= spec.capacity,
          ),
      ),
      'Compacting is enough for a request to fit, and the other window too',
    ],
    [
      runs.some(({ fates }) => fates.includes('vague')),
      'Some combination leaves a fact vague',
    ],
  ])
}

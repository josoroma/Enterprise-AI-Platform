import {
  allSettings,
  bestForAll,
  bestOutcome,
  countChanges,
  firstOptions,
  isBest,
} from '@/lib/labs/request-path/utils'
import { firstMatch, unmet } from '@/lib/labs/rules'
import type { RequestPathSpec } from '@/lib/labs/schema'

export const requestPathIssues = (spec: RequestPathSpec): string[] => {
  const { requests, goal } = spec
  const all = allSettings(spec)
  const start = firstOptions(spec)
  const together = bestForAll(spec)
  return unmet([
    [
      requests.every(({ outcomes }) =>
        all.every((choices) => firstMatch(outcomes, choices)),
      ),
      'Every request ends somewhere, whatever the options',
    ],
    [
      requests.every(({ outcomes }) =>
        outcomes.every((outcome) =>
          all.some((choices) => firstMatch(outcomes, choices) === outcome),
        ),
      ),
      'Every outcome happens with some options',
    ],
    [
      together.every((choices) => countChanges(choices, start) > 0),
      'The options the lab opens with are not the best ones',
    ],
    [
      goal === 'each' ? together.length === 0 : together.length > 0,
      '`each` has no setting that is best for all, and the other goals do',
    ],
    [
      goal !== 'alone' ||
        (together.every((choices) => countChanges(choices, start) > 1) &&
          requests.every(({ outcomes }) =>
            all.some(
              (choices) =>
                countChanges(choices, start) <= 1 &&
                isBest(outcomes, choices, bestOutcome(outcomes, all)),
            ),
          )),
      'In `alone`, one change is enough for each request, and not for all at once',
    ],
  ])
}

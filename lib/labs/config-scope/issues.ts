import type { ConfigScopeSpec } from '@/lib/labs/config-scope/schema'
import {
  arrivalOf,
  isSolved,
  isWellPlaced,
  spotsOf,
  startScope,
} from '@/lib/labs/config-scope/utils'
import { unmet } from '@/lib/labs/rules'

export const configScopeIssues = (spec: ConfigScopeSpec): string[] => {
  const { cards, sessions } = spec
  return unmet([
    [
      !isSolved(spec, startScope(spec)),
      'The lab opens with a card out of place',
    ],
    [
      cards.every((card) =>
        spotsOf(spec, card).some((spot) => isWellPlaced(spec, card, spot)),
      ),
      'Every card has a place that takes it to the sessions that need it, and to no other',
    ],
    [
      cards.every((card) =>
        spotsOf(spec, card).some((spot) => !isWellPlaced(spec, card, spot)),
      ),
      'Every card has a place that is wrong',
    ],
    [
      // A pattern that changes nothing teaches nothing.
      cards.every((card) =>
        spotsOf(spec, card)
          .filter(({ glob }) => glob !== null)
          .every((spot) =>
            sessions.some(
              (session) =>
                arrivalOf(spec, card, spot, session) !==
                arrivalOf(spec, card, { ...spot, glob: null }, session),
            ),
          ),
      ),
      'A pattern changes which sessions get the card',
    ],
  ])
}

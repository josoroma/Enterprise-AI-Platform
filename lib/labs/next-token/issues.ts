import { ROUNDS, START_TEMPERATURE } from '@/lib/labs/next-token/constants'
import { meetsAim } from '@/lib/labs/next-token/utils'
import { unmet } from '@/lib/labs/rules'
import type { NextTokenSpec } from '@/lib/labs/schema'

const TENTHS = Array.from({ length: 11 }, (_, index) => index / 10)

const EVERY_ROUND = Array.from({ length: ROUNDS }, (_, index) => index)

/** Asking again gives another round, so each claim is checked in all of them. */
export const nextTokenIssues = ({ mode, texts }: NextTokenSpec): string[] => {
  if (mode !== 'odds') return []
  const aimed = texts.filter(({ aim }) => aim !== undefined)
  const most = Math.max(...texts.map(({ words }) => words.length))
  const dials = TENTHS.flatMap((temperature) =>
    TENTHS.slice(1).flatMap((topP) =>
      Array.from({ length: most }, (_, index) => ({
        temperature,
        topP,
        topK: index + 1,
      })),
    ),
  )
  const opening = { temperature: START_TEMPERATURE, topP: 1, topK: most }
  return unmet([
    [
      aimed.every((text) =>
        dials.some((each) =>
          EVERY_ROUND.every((round) => meetsAim(text, each, round)),
        ),
      ),
      'Every text reaches its aim with some setting of the dials',
    ],
    [
      dials.every(
        (each) =>
          !aimed.every((text) =>
            EVERY_ROUND.some((round) => meetsAim(text, each, round)),
          ),
      ),
      'No setting is right for both texts, so each job needs its own',
    ],
    [
      aimed.every((text) =>
        EVERY_ROUND.every((round) => !meetsAim(text, opening, round)),
      ),
      'The dials the lab opens with reach neither aim',
    ],
  ])
}

import { DIAL, STATIONS } from '@/lib/labs/command-run/constants'
import type {
  BubbleKind,
  DialMark,
  Outcome,
  Run,
  Strip,
} from '@/lib/labs/command-run/types'
import { round } from '@/lib/labs/numbers'

/** The middle of each of the four columns. */
export const placeStations = ({ width }: Strip): number[] =>
  STATIONS.map((_, index) =>
    round((width * (2 * index + 1)) / (2 * STATIONS.length)),
  )

/** Where a turn is on the dial, in degrees. The first one is at the top. */
export const turnAngle = (turn: number): number =>
  round((Math.min(turn, DIAL.marks) * 360) / DIAL.marks)

/**
 * One mark for each turn. What a run needed and a cap took away is `missing`,
 * and a run with no end fills the whole dial.
 */
export const markDial = (
  { turns, how }: Pick<Outcome, 'turns' | 'how'>,
  needed: Run['turns'],
): DialMark[] =>
  Array.from({ length: DIAL.marks }, (_, index) => ({
    angle: turnAngle(index + 0.5),
    kind:
      index < turns
        ? 'done'
        : how === 'cut' && needed !== undefined && index < needed
          ? 'missing'
          : 'empty',
  }))

/** The comments on the lines of the pull request, at most one for each line. */
export const placeBubbles = (
  { fresh, repeated }: Pick<Outcome, 'fresh' | 'repeated'>,
  known: number,
): BubbleKind[] => [
  ...Array.from({ length: fresh }, () => 'fresh' as const),
  ...Array.from({ length: known }, () =>
    repeated > 0 ? ('repeated' as const) : ('known' as const),
  ),
]

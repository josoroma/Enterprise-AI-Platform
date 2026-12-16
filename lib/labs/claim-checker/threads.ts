import { LOOSE } from '@/lib/labs/claim-checker/constants'
import type {
  Mark,
  Places,
  Point,
  Thread,
} from '@/lib/labs/claim-checker/types'
import { round } from '@/lib/labs/numbers'

/** A thread that leaves one side level and reaches the other level. */
export const connect = (from: Point, to: Point): string => {
  const turn = round((from.x + to.x) / 2)
  return `M${round(from.x)} ${round(from.y)}C${turn} ${round(from.y)} ${turn} ${round(to.y)} ${round(to.x)} ${round(to.y)}`
}

/** The curve is the same from both ends, so its middle is between them. */
export const middleOf = (from: Point, to: Point): Point => ({
  x: round((from.x + to.x) / 2),
  y: round((from.y + to.y) / 2),
})

/** A thread that goes out, finds nothing and curls down, short of the notes. */
export const hangLoose = ({ x, y }: Point, gap: number): string => {
  const reach = Math.min(gap * LOOSE.reach, LOOSE.longest)
  const points = [
    [0.55, 0],
    [1, 0],
    [1, 0.5],
    [1, 1.05],
    [0.5, 1.05],
    [0.55, 0.5],
  ].map(
    ([across = 0, down = 0]) =>
      `${round(x + across * reach)} ${round(y + down * LOOSE.drop)}`,
  )
  return `M${round(x)} ${round(y)}C${points.join(' ')}`
}

/** A short straight thread that waits for the rest of the answer. */
export const holdOut = ({ x, y }: Point, gap: number): string =>
  `M${round(x)} ${round(y)}H${round(x + gap * 0.45)}`

/** The gap between the numbers and the letters, the same for every row. */
export const gapOf = ({ claims, notes }: Places): number => {
  const from = Object.values(claims)[0]
  const to = Object.values(notes)[0]
  return from && to ? Math.max(to.x - from.x, 0) : 0
}

/** The thread on screen goes last, over the others. */
export const drawThreads = (
  marks: readonly Mark[],
  places: Places | null,
): Thread[] => {
  if (!places) return []
  const gap = gapOf(places)
  return marks
    .toSorted((a, b) => Number(a.isCurrent) - Number(b.isCurrent))
    .flatMap(({ claim, passage, kind, isCurrent }) => {
      const from = places.claims[claim]
      const to = passage === null ? null : places.notes[passage]
      if (!from || to === undefined) return []
      const shared = {
        key: `${claim} ${kind} ${passage ?? ''}`,
        kind,
        isCurrent,
      }
      if (to)
        return [
          {
            ...shared,
            path: connect(from, to),
            back: kind === 'snapped' ? connect(to, from) : null,
            middle: middleOf(from, to),
          },
        ]
      return [
        {
          ...shared,
          path: kind === 'loose' ? hangLoose(from, gap) : holdOut(from, gap),
          back: null,
          middle: from,
        },
      ]
    })
}

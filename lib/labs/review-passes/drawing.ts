import { CODE, LIT, PACE, SIZE } from '@/lib/labs/review-passes/constants'
import type { ReviewPassesSpec } from '@/lib/labs/review-passes/schema'
import type {
  Attention,
  BadgeView,
  DrawingView,
  Outcome,
  PassView,
  Review,
  ReviewState,
} from '@/lib/labs/review-passes/types'
import { seeded } from '@/lib/random/utils'

/** The middle of a file, from the top of the drawing. */
export const fileY = (index: number): number =>
  SIZE.top + SIZE.file.height / 2 + index * SIZE.pitch

export const heightOf = (total: number): number =>
  fileY(total - 1) + SIZE.file.height / 2 + SIZE.top

/** Out of one file, down the lane and into another. */
export const traceLink = (x: number, from: number, to: number): string => {
  const { lane, bend } = SIZE
  return `M${x} ${from}H${lane - bend}Q${lane} ${from} ${lane} ${from + bend}V${to - bend}Q${lane} ${to} ${lane - bend} ${to}H${x}`
}

/** The pieces of code of a file, and which of them were read. */
export const codeOf = (
  name: string,
  attention: Attention,
): { x: number; width: number; y: number; isLit: boolean }[] => {
  const next = seeded(name)
  const perRow = LIT.close / CODE.rows.length
  return CODE.rows.flatMap((y, row) => {
    const shares = Array.from({ length: perRow }, () => 0.6 + next())
    const sum = shares.reduce((total, share) => total + share, 0)
    const room = CODE.to - CODE.from - CODE.gap * (perRow - 1)
    return shares.map((share, at) => {
      const before = shares.slice(0, at).reduce((a, b) => a + b, 0)
      return {
        x: CODE.from + (before / sum) * room + at * CODE.gap,
        width: (share / sum) * room,
        y,
        isLit: row * perRow + at < LIT[attention],
      }
    })
  })
}

/** Where everything goes, and when it shows up while the review runs. */
export const layOut = (
  { files }: ReviewPassesSpec,
  { way, runs }: ReviewState,
  { attention, outcomes, passes }: Review,
): Omit<DrawingView, 'description'> => {
  const total = files.length
  const height = heightOf(total)
  const isMoving = runs > 0
  const readAll = total * PACE.file
  const moment = (seconds: number) => (isMoving ? seconds : null)
  const rowsOf = ({ problem }: Outcome): [number, number] => {
    const [first = '', last = first] = problem.files
    return [files.indexOf(first), files.indexOf(last)]
  }
  const whole = { top: 1, height: height - 2 }
  const pass = (view: Omit<PassView, 'at'>, at: number): PassView => ({
    ...view,
    at: moment(at),
  })
  // What was missed shows up when the review is over.
  const end = readAll + (way === 'both' ? PACE.across : 0) + PACE.rest
  const momentOf = ({ isFound, reason }: Outcome, row: number) =>
    moment(
      !isFound ? end : reason === 'compared' ? readAll + PACE.across / 2 : row,
    )
  const reading = (row: number) => row * PACE.file + PACE.rest
  const blind = outcomes.find(({ reason }) => reason === 'assumed')

  return {
    run: runs,
    height,
    passes: [
      ...(passes === 1
        ? [pass({ ...whole, number: 1, side: 'left', takes: readAll }, 0)]
        : files.map((_, row) =>
            pass(
              {
                top: fileY(row) - SIZE.file.height / 2,
                height: SIZE.file.height,
                number: row + 1,
                side: 'left',
                takes: PACE.rest,
              },
              row * PACE.file,
            ),
          )),
      ...(way === 'both'
        ? [
            pass(
              { ...whole, number: passes, side: 'right', takes: PACE.across },
              readAll,
            ),
          ]
        : []),
    ],
    files: files.map((name, row) => ({
      name,
      y: fileY(row),
      attention: attention[row] ?? 'close',
      at: moment(row * PACE.file),
    })),
    links: outcomes.flatMap((outcome) => {
      const { problem, isFound, reason } = outcome
      const [from, to] = rowsOf(outcome)
      const isClash = reason === 'split'
      if (problem.kind !== 'between' && !isClash) return []
      const { badge, file, lane } = SIZE
      const x = isClash ? badge.x + badge.radius : file.x + file.width
      return [
        {
          key: problem.id,
          d: traceLink(x, fileY(from), fileY(to)),
          isFound,
          clash: isClash ? { x: lane, y: (fileY(from) + fileY(to)) / 2 } : null,
          at: momentOf(outcome, reading(to)),
        },
      ]
    }),
    badges: outcomes.flatMap((outcome, index): BadgeView[] => {
      const { problem, isFound, reason, file } = outcome
      const [from, to] = rowsOf(outcome)
      const number = index + 1
      if (problem.kind === 'between')
        return [
          {
            key: problem.id,
            number,
            isFound,
            x: SIZE.lane,
            y: (fileY(from) + fileY(to)) / 2,
            at: momentOf(outcome, reading(to)),
          },
        ]
      return problem.files.map((name) => {
        const row = files.indexOf(name)
        const isMarked = isFound || (reason === 'split' && name === file)
        return {
          key: `${problem.id} ${name}`,
          number,
          isFound: isMarked,
          x: SIZE.badge.x,
          y: fileY(row),
          at: moment(isMarked ? reading(row) : end),
        }
      })
    }),
    blind: blind
      ? { x: SIZE.lane, y: fileY(rowsOf(blind)[0]), at: moment(end) }
      : null,
  }
}

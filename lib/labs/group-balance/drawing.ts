import {
  CROWD,
  EVERYONE,
  PER_FIGURE,
  PERSON_WIDTH,
  STRIPS,
  TRAINED_WITH,
} from '@/lib/labs/group-balance/constants'
import type { Figure, Group, Scores } from '@/lib/labs/group-balance/types'
import { countFew } from '@/lib/labs/group-balance/utils'
import { seededShuffle } from '@/lib/random/utils'

const { side, closed, open, left, lineGap, mix, funnel, blockWidth } = CROWD

const HUNDRED = Array.from({ length: side * side }, (_, index) => index)

/** The people of the big group in the mixed crowd. The other ten come last. */
const MANY_MIXED = side * side - side

/** These many of the big group are right whatever the reader chooses. */
const ALWAYS_RIGHT = 70

/**
 * Who stands where in the mixed crowd. This seed was chosen because it spreads
 * both groups and their mistakes over the whole crowd. Those who are always
 * right go in order, so they walk to their group without crossing.
 */
const mixedCells = (() => {
  const cells = seededShuffle(HUNDRED, 'group-balance-crowd-33695')
  return [
    ...cells.slice(0, ALWAYS_RIGHT).sort((a, b) => a - b),
    ...cells.slice(ALWAYS_RIGHT),
  ]
})()

/** Each of the ten becomes a row of ten. This is where they stand in it. */
const OWN_COLUMN = 5

/**
 * How many of the ten are right in the mixed crowd. Each of them shows what
 * they will show in their own row.
 */
const rightOfTen = (few: number): number =>
  HUNDRED.filter((rank) => rank % side === OWN_COLUMN && rank < few).length

const placeMixed = (person: number) => {
  const cell = mixedCells[person] ?? person
  return {
    x: closed.left + ((cell % side) + 0.5) * closed.cell,
    y: closed.bottom - (Math.floor(cell / side) + 0.5) * closed.row,
    scale: closed.scale,
  }
}

/** The right answers fill a crowd from the bottom, so it reads like a level. */
const placeInGroup = (group: Group, rank: number) => {
  const row = Math.floor(rank / side)
  const overLine = row === side - 1 ? lineGap : 0
  return {
    x: left[group] + ((rank % side) + 0.5) * open.cell,
    y: open.bottom - (row + 0.5) * open.row - overLine,
    scale: open.scale,
  }
}

/** The height of the challenge: 90 of 100 are below it. */
export const LINE_Y = open.bottom - (side - 1) * open.row - lineGap / 2

/** The line crosses both crowds and leaves room for its name between them. */
export const LINE_PATH = `M0 ${LINE_Y}H${left.many + blockWidth}M${left.few} ${LINE_Y}H${left.few + blockWidth}`

export const LINE_NAME = {
  x: (left.many + blockWidth + left.few) / 2,
  y: LINE_Y + 4,
}

const MAX_WAIT = 420

/** People turn one after another, starting from the level there was. */
const waitToTurn = (rank: number, from: number, to: number): number => {
  const isTurning = rank >= Math.min(from, to) && rank < Math.max(from, to)
  if (!isTurning) return 0
  const order = to > from ? rank - from : from - 1 - rank
  return Math.round(order * Math.min(30, MAX_WAIT / Math.abs(to - from)))
}

/** The hundred people of each group, some of them waiting out of sight. */
export const placeCrowd = (
  scores: Scores,
  before: Scores,
  isOpen: boolean,
): Figure[] => {
  const rightMixed = {
    many: scores.all - rightOfTen(scores.few),
    few: rightOfTen(scores.few),
  }
  return (['many', 'few'] as const).flatMap((group) =>
    HUNDRED.map((rank): Figure => {
      const key = `${group}-${rank}`
      const row = Math.floor(rank / side)
      const column = rank % side
      if (isOpen)
        return {
          key,
          ...placeInGroup(group, rank),
          isShown: true,
          isRight: rank < scores[group],
          wait: waitToTurn(rank, before[group], scores[group]),
        }
      // Nine of each ten in the big group, and one of each ten in the small one.
      const person =
        group === 'many' ? row * (side - 1) + Math.min(column, side - 2) : row
      return {
        key,
        ...placeMixed(group === 'many' ? person : MANY_MIXED + person),
        isShown: group === 'many' ? column < side - 1 : column === OWN_COLUMN,
        isRight: person < rightMixed[group],
        wait: 0,
      }
    }),
  )
}

const mixEdge = (people: number): number => people * mix.cell

const ofMix = (index: number): Group => (index < side - 1 ? 'many' : 'few')

/** The ten people that stand for everyone: nine of one group, one of the other. */
export const MIX = Array.from({ length: side }, (_, index) => ({
  x: mixEdge(index + 0.5),
  group: ofMix(index),
}))

/** From the part of everyone that a group is to the crowd that shows it. */
export const funnelPath = (group: Group): string => {
  const [from, to] =
    group === 'many'
      ? [mixEdge(0), mixEdge(side - 1)]
      : [mixEdge(side - 1), mixEdge(side)]
  const start = left[group]
  return `M${from} ${funnel.top}H${to}L${start + blockWidth} ${funnel.bottom}H${start}Z`
}

/** The training examples as figures, with the small group at the end. */
export const placeExamples = (
  share: number,
  size: keyof typeof STRIPS,
): {
  width: number
  height: number
  people: { x: number; y: number; group: Group }[]
} => {
  const { columns, step, rowHeight } = STRIPS[size]
  const total = TRAINED_WITH / PER_FIGURE
  const few = countFew(share) / PER_FIGURE
  return {
    width: (columns - 1) * step + PERSON_WIDTH,
    height: Math.ceil(total / columns) * rowHeight,
    people: Array.from({ length: total }, (_, index) => ({
      x: (index % columns) * step + PERSON_WIDTH / 2,
      y: (Math.floor(index / columns) + 0.5) * rowHeight,
      group: index < total - few ? 'many' : 'few',
    })),
  }
}

/** The name of everyone and their number, which follows it once it is open. */
export const placeEveryone = (name: string, isOpen: boolean) => {
  const { nameY, scoreY, scale } = EVERYONE[isOpen ? 'open' : 'closed']
  const nameWidth = name.length * EVERYONE.nameSize * 0.56
  return {
    name: { x: 0, y: nameY },
    score: { x: isOpen ? nameWidth + 8 : 0, y: scoreY, scale },
  }
}

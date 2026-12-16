import type {
  Ball,
  StairFrame,
  Stairs,
  Step,
} from '@/lib/labs/next-token/types'
import { wordAt } from '@/lib/labs/next-token/utils'

/** A chance close to nothing still shows as a sliver. */
const THINNEST = 2

/** A dashed outline needs more than that to look like one. */
const THINNEST_GHOST = 6

type Part = { start: number; width: number }

/** Where each share of the line starts, one after the other. */
const lineUp = (chances: readonly number[], frame: StairFrame): Part[] => {
  const room = frame.width - 2 * frame.inset
  const last = frame.width - frame.inset - THINNEST
  let passed = 0
  return chances.map((chance) => {
    const start = Math.min(last, frame.inset + passed * room)
    passed += chance
    return { start, width: Math.max(THINNEST, chance * room) }
  })
}

const drawSteps = (
  chances: readonly number[],
  whole: readonly number[],
  frame: StairFrame,
): Step[] => {
  const pitch = frame.label + frame.lane + frame.bar
  const parts = lineUp(chances, frame)
  const before = lineUp(whole, frame)
  const right = frame.width - frame.inset
  return parts.map(({ start, width }, index) => {
    const isRemoved = chances[index] === 0
    const place = before[index]
    const end = Math.min(right, start + width)
    const outline = Math.max(THINNEST_GHOST, place?.width ?? 0)
    return {
      index,
      x: isRemoved ? right : start,
      y: frame.head + index * pitch + frame.label + frame.lane,
      width: isRemoved ? 0 : end - start,
      ghost:
        isRemoved && place && (whole[index] ?? 0) > 0
          ? { x: Math.min(place.start, right - outline), width: outline }
          : null,
    }
  })
}

/**
 * A ball rests on the bar under the place where it fell, or on the balls that
 * were already there.
 */
const dropBalls = (
  chances: readonly number[],
  numbers: readonly number[],
  steps: readonly Step[],
  frame: StairFrame,
): Ball[] => {
  const size = 2 * frame.radius
  const placed: { word: number; x: number; level: number }[] = []
  for (const number of numbers) {
    const word = wordAt(chances, number)
    const x = frame.inset + number * (frame.width - 2 * frame.inset)
    const taken = placed
      .filter((ball) => ball.word === word && Math.abs(ball.x - x) < size)
      .map(({ level }) => level)
    let level = 0
    while (taken.includes(level)) level += 1
    placed.push({ word, x, level })
  }
  const highest = Math.max(1, ...placed.map(({ level }) => level))
  // A pile taller than its lane closes up instead of covering the text above.
  const rise = Math.min(size * 0.92, (frame.lane - size) / highest)
  return placed.map(({ word, x, level }, index) => ({
    index,
    x,
    y: (steps[word]?.y ?? 0) - frame.radius - level * rise,
  }))
}

/**
 * The odds as stairs: one bar for each word, as wide as its chance, and each
 * one starts where the one above ends. A random place along the top is then a
 * random word, the one whose bar is under it. `whole` has the chances before a
 * dial removed any word.
 */
export const drawStairs = (
  chances: readonly number[],
  whole: readonly number[],
  numbers: readonly number[],
  frame: StairFrame,
): Stairs => {
  const steps = drawSteps(chances, whole, frame)
  return {
    frame,
    height:
      frame.head +
      chances.length * (frame.label + frame.lane + frame.bar) +
      frame.foot,
    steps,
    balls: dropBalls(chances, numbers, steps, frame),
  }
}

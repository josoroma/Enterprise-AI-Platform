import { describe, expect, it } from 'vitest'

import {
  BATCH,
  FRAMES,
  MESSAGES,
  PLACES,
} from '@/lib/labs/tool-checkpoint/constants'
import {
  countBy,
  isOver,
  lengthOf,
  placeDot,
  planBatch,
} from '@/lib/labs/tool-checkpoint/journey'
import type { Frame, Rule, Setup } from '@/lib/labs/tool-checkpoint/types'
import { followBatch, tally } from '@/lib/labs/tool-checkpoint/utils'
import { labSample } from '@/lib/testing/lab-sample'

const RULES = [
  ...labSample('tool-checkpoint', 'enforced-steps').rules,
  ...labSample('tool-checkpoint', 'agent-hooks').rules,
]
const SIZES: Frame[] = Object.values(FRAMES)
const SETUPS: Setup[] = PLACES.flatMap((place) =>
  MESSAGES.map((message) => ({ place, message })),
)

const plan = (frame: Frame, rule: Rule, setup: Setup, run = 0) =>
  planBatch(frame, rule, setup, followBatch(rule, setup, run))

const rule = (id: string): Rule => {
  const found = RULES.find((item) => item.id === id)
  if (!found) throw new Error(`There is no rule ${id}`)
  return found
}

describe('planBatch', () => {
  it('keeps every dot inside the drawing at every moment', () => {
    for (const frame of SIZES)
      for (const each of RULES)
        for (const setup of SETUPS) {
          const points = plan(frame, each, setup).flatMap((steps) =>
            steps.map(({ point }) => point),
          )
          const { radius } = frame.seats
          const xs = points.map(([x]) => x)
          const ys = points.map(([, y]) => y)
          expect(Math.min(...xs, ...ys)).toBeGreaterThanOrEqual(radius)
          expect(Math.max(...xs)).toBeLessThanOrEqual(frame.width - radius)
          expect(Math.max(...ys)).toBeLessThanOrEqual(frame.height - radius)
        }
  })

  it('never goes back in time, and is over in less than five seconds', () => {
    for (const each of RULES)
      for (const setup of SETUPS) {
        const plans = plan(FRAMES.wide, each, setup)
        for (const steps of plans)
          expect(steps.map(({ at }) => at)).toEqual(
            steps.map(({ at }) => at).toSorted((a, b) => a - b),
          )
        expect(lengthOf(plans)).toBeGreaterThan(1)
        expect(lengthOf(plans)).toBeLessThan(5)
      }
  })

  it('takes as long at both sizes', () => {
    for (const each of RULES)
      for (const setup of SETUPS)
        expect(
          plan(FRAMES.narrow, each, setup).map((steps) =>
            steps.map(({ at, happens }) => [at, happens]),
          ),
        ).toEqual(
          plan(FRAMES.wide, each, setup).map((steps) =>
            steps.map(({ at, happens }) => [at, happens]),
          ),
        )
  })

  it('gives each dot a place of its own at the end', () => {
    for (const frame of SIZES)
      for (const each of RULES)
        for (const setup of SETUPS)
          for (const run of [0, 1, 2, 3]) {
            const dots = plan(frame, each, setup, run).map((steps) =>
              placeDot(steps, null),
            )
            const gaps = dots.flatMap((a, index) =>
              dots
                .slice(index + 1)
                .map((b) => Math.hypot(a.x - b.x, a.y - b.y)),
            )
            expect(Math.min(...gaps)).toBeGreaterThan(2 * frame.seats.radius)
          }
  })

  it('ends as the rules say', () => {
    for (const each of RULES)
      for (const setup of SETUPS) {
        const fates = followBatch(each, setup, 0)
        const ends = plan(FRAMES.narrow, each, setup).map(
          (steps) => placeDot(steps, null).look.tone,
        )
        expect(ends).toEqual(fates.map(({ end }) => end))
      }
  })

  it('turns a blocked call back before it crosses the wall', () => {
    const setup = { place: 'before', message: 'bare' } as const
    for (const frame of SIZES) {
      const fates = followBatch(rule('verified'), setup, 0)
      const plans = plan(frame, rule('verified'), setup)
      for (const [index, steps] of plans.entries()) {
        if (fates[index]?.end !== 'stuck') continue
        for (const { point } of steps)
          expect(point[frame.isUpright ? 1 : 0]).toBeLessThan(
            frame.before.at - frame.seats.radius,
          )
      }
    }
  })

  it('sends a large refund to a person and never to the tool', () => {
    const setup = { place: 'before', message: 'clear' } as const
    const fates = followBatch(rule('limit'), setup, 0)
    for (const frame of SIZES) {
      const { tray } = frame
      const plans = plan(frame, rule('limit'), setup)
      for (const [index, steps] of plans.entries()) {
        const { x, y } = placeDot(steps, null)
        const isInTray =
          x > tray.x &&
          x < tray.x + tray.width &&
          y > tray.y &&
          y < tray.y + tray.height
        expect(isInTray).toBe(fates[index]?.isConcerned)
      }
    }
  })

  it('gives every date the same shape after the hook', () => {
    const shapes = (setup: Setup) =>
      new Set(
        plan(FRAMES.wide, rule('dates'), setup).map(
          (steps) => placeDot(steps, null).look.shape,
        ),
      )
    expect(shapes({ place: 'after', message: 'bare' })).toEqual(
      new Set(['disc']),
    )
    expect(shapes({ place: 'before', message: 'bare' })).toEqual(
      new Set(['triangle', 'square', 'diamond']),
    )
  })
})

describe('placeDot', () => {
  const [steps = []] = plan(FRAMES.wide, rule('verified'), {
    place: 'none',
    message: 'bare',
  })

  it('moves from one place to the next', () => {
    const start = placeDot(steps, 0)
    const end = placeDot(steps, null)
    const middle = placeDot(steps, lengthOf([steps]) / 2)
    expect(start.isResting).toBe(false)
    expect(end.isResting).toBe(true)
    expect(middle.x).toBeGreaterThan(start.x)
    expect(middle.x).toBeLessThan(end.x)
  })

  it('rests where it ends, however late it is', () => {
    expect(placeDot(steps, 60)).toEqual(placeDot(steps, null))
  })

  it('needs a way', () => {
    expect(() => placeDot([], 0)).toThrow('A dot has a way')
  })
})

describe('countBy', () => {
  it('starts at zero and ends at the tally', () => {
    for (const each of RULES)
      for (const setup of SETUPS) {
        const plans = plan(FRAMES.wide, each, setup)
        const ends = tally(followBatch(each, setup, 0))
        expect(Object.values(countBy(plans, 0))).toEqual([0, 0, 0, 0, 0, 0, 0])
        const { done, harm, stuck, blocked } = countBy(plans, null)
        expect({ done, harm, stuck, blocked }).toEqual(ends)
      }
  })

  it('counts the money that is gone before the check that comes late', () => {
    const plans = plan(FRAMES.wide, rule('verified'), {
      place: 'after',
      message: 'bare',
    })
    const moments = Array.from({ length: 40 }, (_, index) => index / 10)
    for (const at of moments) {
      const { missed, warned, harm } = countBy(plans, at)
      expect(warned).toBeLessThanOrEqual(missed)
      expect(harm).toBeLessThanOrEqual(warned)
    }
    expect(countBy(plans, null).warned).toBe(countBy(plans, null).missed)
  })

  it('rewrites every result of the three systems', () => {
    const plans = plan(FRAMES.wide, rule('dates'), {
      place: 'after',
      message: 'bare',
    })
    expect(countBy(plans, null).changed).toBe(BATCH)
  })
})

describe('isOver', () => {
  it('says when a conversation has ended', () => {
    const [steps = []] = plan(FRAMES.wide, rule('dates'), {
      place: 'none',
      message: 'bare',
    })
    expect(isOver(steps, 0)).toBe(false)
    expect(isOver(steps, lengthOf([steps]))).toBe(true)
    expect(isOver(steps, null)).toBe(true)
  })
})

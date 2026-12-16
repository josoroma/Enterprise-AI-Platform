import { describe, expect, it } from 'vitest'

import { BATCH, ROUNDS, STAIR_FRAMES } from '@/lib/labs/next-token/constants'
import { drawStairs } from '@/lib/labs/next-token/stairs'
import type { Dials } from '@/lib/labs/next-token/types'
import {
  chancesOf,
  drawNumbers,
  scoresOf,
  wordAt,
} from '@/lib/labs/next-token/utils'
import { labSample } from '@/lib/testing/lab-sample'

const texts = [
  ...labSample('next-token', 'inference-parameters', 'temperature').texts,
  ...labSample('next-token', 'strengths-and-limits').texts,
]
const [name] = texts
if (!name) throw new Error('The sample has no texts')

const PLACES = [0, 0.1, 0.2, 0.4, 0.5, 1].flatMap((temperature) =>
  [0.1, 0.5, 0.9, 1].flatMap((topP) =>
    [1, 2, 5].map((topK) => ({ temperature, topP, topK })),
  ),
)

const draw = (
  text: (typeof texts)[number],
  dials: Dials,
  frame: (typeof STAIR_FRAMES)[keyof typeof STAIR_FRAMES],
  round = 0,
  count = BATCH,
) => {
  const scores = scoresOf(text)
  const chances = chancesOf(scores, dials)
  const whole = chancesOf(scores, { ...dials, topP: 1, topK: scores.length })
  const numbers = drawNumbers(round * BATCH, count)
  return {
    numbers,
    chances,
    ...drawStairs(chances, whole, numbers, frame),
  }
}

describe.each(Object.entries(STAIR_FRAMES))('drawStairs, %s', (_, frame) => {
  const right = frame.width - frame.inset

  it('starts each bar where the one above ends, up to 100%', () => {
    const { steps, chances } = draw(
      name,
      { temperature: 1, topP: 1, topK: 5 },
      frame,
    )
    expect(steps[0]?.x).toBe(frame.inset)
    steps.forEach(({ x, width }, index) => {
      const next = steps[index + 1]
      expect(x + width).toBeCloseTo(next ? next.x : right, 6)
      expect(width / (right - frame.inset)).toBeCloseTo(chances[index] ?? 0, 6)
    })
  })

  it('rests every ball on the bar of its word, inside its lane', () => {
    for (const text of texts)
      for (const dials of PLACES)
        for (let round = 0; round < ROUNDS; round += 1) {
          const { steps, balls, numbers, chances } = draw(
            text,
            dials,
            frame,
            round,
          )
          balls.forEach(({ x, y }, index) => {
            const step = steps[wordAt(chances, numbers[index] ?? 0)]
            if (!step) throw new Error('A ball has no bar')
            expect(x).toBeGreaterThanOrEqual(step.x - 1e-6)
            expect(x).toBeLessThanOrEqual(step.x + step.width + 1e-6)
            expect(y + frame.radius).toBeLessThanOrEqual(step.y + 1e-6)
            expect(y - frame.radius).toBeGreaterThanOrEqual(
              step.y - frame.lane - 1e-6,
            )
          })
        }
  })

  it('keeps each word, its balls and its bar in a row of their own', () => {
    const { steps } = draw(name, { temperature: 1, topP: 1, topK: 5 }, frame)
    steps.forEach(({ y }, index) => {
      const top = y - frame.lane - frame.label
      const above = steps[index - 1]
      expect(top).toBeGreaterThanOrEqual(
        above ? above.y + frame.bar : frame.ruler,
      )
    })
  })

  it('never hides a ball behind another', () => {
    for (const text of texts)
      for (const dials of PLACES)
        for (let round = 0; round < ROUNDS; round += 1) {
          const { balls } = draw(text, dials, frame, round)
          const closest = Math.min(
            ...balls.flatMap((ball, index) =>
              balls
                .slice(index + 1)
                .map((other) => Math.hypot(ball.x - other.x, ball.y - other.y)),
            ),
          )
          expect(closest).toBeGreaterThan(frame.radius * 1.5)
        }
  })

  it('stays inside the drawing, also with six words', () => {
    const chances = [0.5, 0.3, 0.1, 0.06, 0.039, 0.001]
    const { steps, balls, height } = drawStairs(
      chances,
      chances,
      [0, 0.5, 0.9999999],
      frame,
    )
    for (const { x, y, width } of steps) {
      expect(x).toBeGreaterThanOrEqual(frame.inset)
      expect(x + width).toBeLessThanOrEqual(right)
      // A chance close to nothing is still there to see.
      expect(width).toBeGreaterThanOrEqual(2)
      expect(y + frame.bar).toBeLessThan(height)
    }
    for (const { x, y } of balls) {
      // The last one has a ring around it.
      expect(x - frame.radius - 2.5).toBeGreaterThanOrEqual(0)
      expect(x + frame.radius + 2.5).toBeLessThanOrEqual(frame.width)
      expect(y - frame.radius).toBeGreaterThanOrEqual(0)
    }
  })

  it('leaves an outline where a dial removed a bar', () => {
    const { steps } = draw(name, { temperature: 1, topP: 1, topK: 2 }, frame)
    const before = draw(name, { temperature: 1, topP: 1, topK: 5 }, frame)
    expect(steps.map(({ ghost }) => ghost !== null)).toEqual([
      false,
      false,
      true,
      true,
      true,
    ])
    expect(steps.slice(2).map(({ width }) => width)).toEqual([0, 0, 0])
    expect(steps[2]?.ghost?.x).toBeCloseTo(before.steps[2]?.x ?? 0, 6)
    expect(steps[2]?.ghost?.width).toBeCloseTo(before.steps[2]?.width ?? 0, 6)
    // One with hardly any chance is still an outline, inside the drawing.
    const thin = draw(name, { temperature: 0.2, topP: 1, topK: 4 }, frame)
    const ghost = thin.steps[4]?.ghost
    expect(ghost?.width).toBeGreaterThanOrEqual(6)
    expect((ghost?.x ?? 0) + (ghost?.width ?? 0)).toBeLessThanOrEqual(right)
    // The bars that are left take its place.
    const last = steps[1]
    expect((last?.x ?? 0) + (last?.width ?? 0)).toBeCloseTo(right, 6)
  })
})

it('keeps every ball over the same place when a dial moves', () => {
  const places = [0.2, 1].map((temperature) =>
    draw(
      name,
      { temperature, topP: 1, topK: 5 },
      STAIR_FRAMES.narrow,
    ).balls.map(({ x }) => x),
  )
  expect(places[0]).toEqual(places[1])
})

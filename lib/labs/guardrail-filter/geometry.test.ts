import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  DRAWING,
  FRAMES,
  OPEN_SLOT,
} from '@/lib/labs/guardrail-filter/constants'
import { drawPicture, measureWay } from '@/lib/labs/guardrail-filter/geometry'
import type { Picture } from '@/lib/labs/guardrail-filter/types'
import {
  everySetting,
  setFilters,
  startFilter,
} from '@/lib/labs/guardrail-filter/utils'
import { viewLanes } from '@/lib/labs/guardrail-filter/view'
import type { GuardrailFilterSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const risks = labSample('guardrail-filter', 'prompt-risks')
const store = labSample('guardrail-filter', 'responsible-ai-features')
const sizes = ['small', 'narrow', 'wide'] as const

const draw = (
  spec: GuardrailFilterSpec,
  size: (typeof sizes)[number],
  choices: Record<string, string>,
  isSecretIn = true,
): Picture =>
  drawPicture(
    viewLanes(
      spec,
      setFilters(spec, startFilter(spec), { choices, isSecretIn }),
      'es',
    ),
    FRAMES[size],
    spec.secret !== undefined,
  )

const laneOf = ({ lanes }: Picture, id: string) => {
  const found = lanes.find(({ lane }) => lane.id === id)
  if (!found) throw new Error(`No lane ${id}`)
  return found
}

describe.each(sizes)('the %s drawing', (size) => {
  const frame = FRAMES[size]

  it('goes from left to right without things on top of each other', () => {
    const { number, start, entrance, model, exit, end, mark, width } = frame
    const places = [
      number - DRAWING.numberRadius,
      number + DRAWING.numberRadius,
      frame.words?.x ?? start,
      start,
      entrance - DRAWING.bar / 2,
      entrance + DRAWING.bar / 2,
      model.from,
      model.to,
      exit - DRAWING.bar / 2,
      exit + DRAWING.bar / 2,
      end,
      mark - DRAWING.markRadius,
      mark + DRAWING.markRadius,
      width,
    ]
    expect(places).toEqual([...places].sort((a, b) => a - b))
    expect(places[0]).toBeGreaterThan(0)
  })

  it.each([risks, store])(
    'stays inside its box at every setting, with $messages.length messages',
    (spec) => {
      for (const choices of everySetting(spec.filters)) {
        const { lanes, gates, height, model } = draw(spec, size, choices)
        for (const { y, legs, lane, words } of lanes) {
          expect(y - frame.pitch / 2).toBeGreaterThan(0)
          expect(y + frame.pitch / 2).toBeLessThan(height)
          expect(words.length).toBeLessThanOrEqual(2)
          for (const { from, to, band } of legs) {
            expect(to).toBeGreaterThan(from)
            expect(from).toBeGreaterThanOrEqual(frame.start)
            expect(to).toBeLessThanOrEqual(frame.end)
            // It never touches the next lane.
            expect(band).toBeLessThan(frame.pitch - 8)
          }
          expect(legs.at(-1)?.to === frame.end).toBe(lane.ending !== 'stop')
        }
        for (const { jaws } of gates)
          for (const { height: length, y } of jaws) {
            expect(length).toBeGreaterThan(0)
            expect(y + length).toBeLessThan(height)
          }
        expect(model.y + model.height).toBeLessThan(height)
      }
    },
  )

  it('stops a message at its gate', () => {
    const attack = laneOf(draw(risks, size, { attack: 'low' }), 'game')
    expect(attack.legs).toHaveLength(1)
    expect(attack.legs[0]).toMatchObject({
      from: frame.start,
      to: frame.entrance - DRAWING.bar / 2,
    })
    const insult = laneOf(draw(store, size, { content: 'on' }), 'insult')
    expect(insult.legs).toHaveLength(1)
    expect(insult.legs[0]).toMatchObject({
      from: frame.model.to,
      to: frame.exit - DRAWING.bar / 2,
    })
  })

  it('covers the data between the exit gate and the end', () => {
    const neighbor = laneOf(draw(store, size, { private: 'mask' }), 'neighbor')
    const { width, gap } = DRAWING.cover
    const { covers } = neighbor
    expect(covers).toHaveLength(size === 'small' ? 1 : 2)
    // Neither the gate, the arrow nor the next block touches a block.
    const edges = [frame.exit + DRAWING.bar / 2, ...covers]
    covers.forEach((x, at) => {
      const before = (edges[at] ?? 0) + (at ? width : 0)
      expect(x - before).toBeGreaterThanOrEqual(gap)
    })
    expect((covers.at(-1) ?? 0) + width + gap).toBeLessThanOrEqual(
      frame.end - DRAWING.arrow,
    )
    const off = draw(store, size, { private: 'off' })
    expect(laneOf(off, 'neighbor').covers).toEqual([])
  })

  it('takes what a tool brings past the end of the entrance gate', () => {
    const picture = draw(risks, size, { attack: 'high' })
    const review = laneOf(picture, 'review')
    const [entrance, exit] = picture.gates
    expect(entrance?.to).toBe(review.y - frame.pitch / 2)
    expect(entrance?.jaws.some(({ id }) => id.startsWith('review'))).toBe(false)
    expect(exit?.to).toBe(review.y + frame.pitch / 2)
  })

  it('leaves the same room on both sides of a message', () => {
    const { gates, lanes } = draw(risks, size, { attack: 'medium' })
    for (const { id: gate, jaws } of gates)
      for (const { lane, y } of lanes) {
        const above = jaws.find(({ id }) => id === `${lane.id}-above`)
        const below = jaws.find(({ id }) => id === `${lane.id}-below`)
        if (!above || !below) continue
        expect(y - (above.y + above.height)).toBeCloseTo(lane.slots[gate] / 2)
        expect(below.y - y).toBeCloseTo(lane.slots[gate] / 2)
      }
  })

  it('keeps the secret in the prompt or between the model and the gate', () => {
    const { secret, top, model } = draw(risks, size, { attack: 'none' })
    if (!secret) throw new Error('No secret')
    expect(secret.x).toBeGreaterThan(model.x)
    expect(secret.x + secret.width).toBeLessThan(model.x + model.width)
    expect(secret.y).toBeLessThan(top)
    expect(secret.out).toBeGreaterThan(frame.model.to + 6)
    expect(secret.out).toBeLessThan(frame.exit - 6)
    expect(draw(store, size, {}).secret).toBeNull()
  })
})

// The narrowest place of each drawing: a window of 320px, 19rem and 38rem.
it.each([
  ['small', 254],
  ['narrow', 304],
  ['wide', 608],
] as const)('gives a finger a lane apart from the next: %s', (size, place) => {
  const { width, pitch } = FRAMES[size]
  const scale = place / width
  expect((pitch - DRAWING.laneGap) * scale).toBeGreaterThanOrEqual(44)
  expect(DRAWING.laneGap * scale).toBeGreaterThanOrEqual(8)
})

it('writes the start of each message only where it fits', () => {
  for (const spec of [risks, store])
    for (const locale of LOCALES) {
      const lanes = viewLanes(spec, startFilter(spec), locale)
      for (const size of sizes)
        for (const { words } of drawPicture(lanes, FRAMES[size], false).lanes) {
          expect(words.length > 0).toBe(size === 'wide')
          for (const { text } of words)
            expect(text.length).toBeLessThanOrEqual(36)
        }
    }
})

it('turns an attack that gets through into a plain answer', () => {
  const way = measureWay(
    { side: 'in', ending: 'pass', sure: 'medium' },
    FRAMES.narrow,
  )
  expect(way.map(({ band }) => band > 0)).toEqual([true, false])
  expect(way.map(({ delay }) => delay)).toEqual([0, 0.3])
  expect(OPEN_SLOT).toBeLessThan(FRAMES.narrow.pitch)
})

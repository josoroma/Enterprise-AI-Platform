import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { SHEETS } from '@/lib/labs/message-loop/constants'
import {
  BARS,
  CHIP,
  layScene,
  placeResult,
  TAG,
} from '@/lib/labs/message-loop/scene'
import type { MessageLoopSpec } from '@/lib/labs/message-loop/schema'
import type { LoopState, Scene, Sheet } from '@/lib/labs/message-loop/types'
import { labSample } from '@/lib/testing/lab-sample'

const sample = labSample('message-loop', 'agentic-loop')

const fill = (letters: number) => {
  const text =
    'palabras '
      .repeat(20)
      .slice(0, letters - 1)
      .trimEnd() + '.'
  return { es: text, en: text }
}

/** Every text as long as the settings allow, and two calls each time. */
const longest: MessageLoopSpec = {
  ...sample,
  question: fill(80),
  responses: sample.responses.map((response) => ({
    ...response,
    text: fill(80),
    calls:
      response.calls.length === 0
        ? []
        : [1, 2].map(() => ({
            tool: 'read_the_shelf',
            input: '{"part": "B12", "shop": "Centros"}',
            result: fill(20),
          })),
  })),
}

const at = (step: number): LoopState => ({ step, tried: [], isDone: false })

const layAll = (spec: MessageLoopSpec, sheet: Sheet, locale: Locale): Scene[] =>
  spec.responses.map((response, step) =>
    layScene(spec, at(step), response.text[locale], sheet, locale),
  )

const cases = Object.entries(SHEETS).flatMap(([size, sheet]) =>
  LOCALES.flatMap((locale) =>
    Object.entries({ sample, longest }).map(([name, spec]) => ({
      size,
      locale,
      name,
      scenes: layAll(spec, sheet, locale),
      sheet: sheet as Sheet,
    })),
  ),
)

describe.each(cases)('$size, $locale, $name', ({ scenes, sheet }) => {
  it('is as tall at every moment, so the buttons never move', () => {
    expect(new Set(scenes.map(({ height }) => height)).size).toBe(1)
  })

  it('puts one thing below the other, inside the drawing', () => {
    for (const { panel, response, slot, screen, height } of scenes) {
      expect(response.y).toBeGreaterThan(panel.y + panel.height)
      expect(response.tag.y + TAG).toBeGreaterThan(response.y + response.height)
      expect(slot.y).toBeGreaterThan(response.tag.y + TAG)
      expect(slot.y + sheet.slot.height).toBeLessThanOrEqual(height)
      expect(screen.y + screen.height).toBeLessThanOrEqual(height)
      if (!sheet.screen.isPhone)
        expect(screen.y).toBeGreaterThan(slot.y + sheet.slot.height)
    }
  })

  it('keeps the response and its stop reason inside its card', () => {
    for (const { response } of scenes) {
      const { x, y, height, tag, requests } = response
      expect(x).toBeGreaterThanOrEqual(sheet.list.x)
      expect(x + sheet.card.width).toBeLessThanOrEqual(sheet.width)
      expect(tag.x).toBeGreaterThan(x)
      expect(tag.x + tag.width).toBeLessThan(x + sheet.card.width)
      for (const { y: top, input } of requests) {
        expect(top).toBeGreaterThan(y)
        const bottom = top + CHIP + 2 + input.length * sheet.code.line
        expect(bottom).toBeLessThanOrEqual(tag.y)
        expect(y + height).toBeGreaterThan(bottom)
      }
    }
  })

  it('gives each message of the list its own line', () => {
    for (const { panel, question, rounds } of scenes) {
      const lines = rounds.flatMap(({ y, calls }) => [
        y,
        ...calls.map(({ resultY }) => resultY),
      ])
      let last = question.y
      for (const y of lines) {
        expect(y - last).toBe(sheet.row.pitch)
        last = y
      }
      expect(last + sheet.row.height).toBeLessThanOrEqual(
        panel.y + panel.height,
      )
    }
  })

  it('keeps calls to the right of their results, so no wire crosses', () => {
    const { textX } = placeResult(sheet)
    for (const { textX: bars, calls } of scenes.flatMap(
      ({ rounds }) => rounds,
    )) {
      expect(bars).toBeGreaterThanOrEqual(sheet.list.x + sheet.list.pad)
      let last = bars + BARS
      for (const { x, wire, resultY } of calls) {
        expect(x).toBeGreaterThan(last)
        last = x + CHIP
        const [, end] = wire.match(/H([\d.]+)$/) ?? []
        expect(Number(end)).toBeGreaterThan(textX)
        expect(Number(end)).toBeLessThan(x + CHIP / 2)
        expect(wire).toContain(`V${resultY + sheet.row.height / 2 - 6}`)
      }
      expect(last).toBeLessThanOrEqual(
        sheet.list.x + sheet.list.width - sheet.list.pad + 0.01,
      )
    }
  })
})

it.each(Object.entries(SHEETS))(
  'breaks the customer’s text before the edge of its box, %s',
  (_, { screen }) => {
    // A letter of a long line is 0.46 of its size wide, on average.
    expect(screen.letters * screen.size * 0.46).toBeLessThan(screen.width - 22)
  },
)

it.each(cases.filter(({ name }) => name === 'sample'))(
  'writes every text in full, $size, $locale',
  ({ scenes, sheet, locale }) => {
    for (const [step, { response, screen }] of scenes.entries()) {
      const { text, calls } = sample.responses[step] ?? {}
      expect(response.lines.join(' ')).toBe(text?.[locale])
      expect(screen.reply.join(' ')).toBe(text?.[locale])
      expect(response.requests.map(({ input }) => input.join(' '))).toEqual(
        calls?.map(({ input }) => input),
      )
    }
    const [first, second] = scenes
    expect(first?.question.lines.join(' ')).toBe(sample.question[locale])
    expect(first?.screen.question.join(' ')).toBe(
      sheet.screen.isPhone ? sample.question[locale] : '',
    )
    // Once there is more to read, one line of it is enough.
    expect(second?.question.lines).toHaveLength(1)
  },
)

it('marks the round that has just gone out, until the end', () => {
  const marks = (state: LoopState) =>
    layScene(sample, state, null, SHEETS.wide, 'es').rounds.map(
      ({ isLatest }) => isLatest,
    )
  expect(marks(at(0))).toEqual([])
  expect(marks(at(2))).toEqual([false, true])
  expect(marks({ ...at(3), isDone: true })).toEqual([false, false, false])
})

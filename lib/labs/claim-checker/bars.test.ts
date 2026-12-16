import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  drawBar,
  layClaims,
  placeNumber,
  viewScores,
} from '@/lib/labs/claim-checker/bars'
import {
  BAR_FRAMES,
  NUMBER_ROOM,
  PASS,
  THRESHOLD,
} from '@/lib/labs/claim-checker/constants'
import type { Edit, Sheet } from '@/lib/labs/claim-checker/types'
import {
  openScores,
  readSheet,
  scoreAnswer,
  startChecker,
} from '@/lib/labs/claim-checker/utils'
import { allChoices } from '@/lib/labs/rules'
import { labSample } from '@/lib/testing/lab-sample'

const bus = labSample('claim-checker', 'ai-threats-and-grounding')

const sheetWith = (edits: Record<string, Edit> = {}): Sheet =>
  readSheet(bus, { ...openScores(bus, startChecker(bus)), edits })

/** Every way to keep, correct or remove the five claims. */
const SHEETS = (
  allChoices(
    bus.claims.map(({ id, correction }) => ({
      id,
      states: correction ? ['keep', 'correct', 'remove'] : ['keep', 'remove'],
    })),
  ) as Record<string, Edit>[]
).map(sheetWith)

describe('layClaims', () => {
  it('puts the claims that count first', () => {
    const order = (score: 'grounding' | 'relevance') =>
      layClaims(sheetWith(), score, 100)
        .toSorted((a, b) => a.x - b.x)
        .map(({ number, isCounted }) => `${number}${isCounted ? '+' : '-'}`)
    expect(order('grounding')).toEqual(['1+', '3+', '5+', '2-', '4-'])
    expect(order('relevance')).toEqual(['1+', '2+', '3+', '4+', '5-'])
  })

  it('fills as much of the bar as the score says, for every edit', () => {
    expect(SHEETS).toHaveLength(72)
    for (const sheet of SHEETS)
      for (const score of ['grounding', 'relevance'] as const) {
        const segments = layClaims(sheet, score, 1)
        const filled = segments
          .filter(({ isCounted }) => isCounted)
          .reduce((sum, { width }) => sum + width, 0)
        const scores = scoreAnswer(sheet.claims, sheet.edits)
        expect(filled).toBeCloseTo(scores?.[score] ?? 0)
      }
  })

  it('gives a removed claim no room', () => {
    const [, second] = layClaims(
      sheetWith({ 'one-day': 'remove' }),
      'grounding',
      100,
    )
    expect(second).toMatchObject({ number: 2, width: 0 })
  })
})

describe('placeNumber', () => {
  const part = { x: 200, width: 60 }

  it('puts the number near the start of its claim', () => {
    expect(placeNumber(part, 20, [])).toBe(220)
    expect(placeNumber(part, 20, [100, 210, 230])).toBe(220)
  })

  it('moves it near the end when a line would cross it', () => {
    for (const line of [211, 220, 229])
      expect(placeNumber(part, 20, [line])).toBe(240)
  })
})

describe.each(Object.entries(BAR_FRAMES))('drawBar, %s', (_, frame) => {
  const draw = (sheet: Sheet, threshold: number = THRESHOLD.start) =>
    drawBar(sheet, 'grounding', threshold, frame)

  it('keeps every claim and its number inside the bar', () => {
    for (const sheet of SHEETS)
      for (const { x, width } of draw(sheet).segments) {
        expect(x).toBeGreaterThanOrEqual(0)
        expect(x + width).toBeLessThanOrEqual(frame.width + 0.001)
        // Half a digit on each side, also with text at 200%.
        if (width > 0) expect(width).toBeGreaterThan(frame.inset + 10)
      }
  })

  it('draws the lines where the slider and the goal are', () => {
    expect(draw(sheetWith(), 50).threshold).toBe(frame.width / 2)
    expect(draw(sheetWith(), 99).threshold).toBeCloseTo(0.99 * frame.width)
    expect(draw(sheetWith()).goal).toBe(PASS * frame.width)
  })

  it('keeps the numbers off the lines for every edit and threshold', () => {
    for (const sheet of SHEETS)
      for (let percent = THRESHOLD.min; percent <= THRESHOLD.max; percent++) {
        const { segments, threshold, goal } = draw(sheet, percent)
        const gaps = segments
          .filter(({ width }) => width > 0)
          .flatMap(({ numberX }) =>
            [threshold, goal].map((line) => Math.abs(numberX - line)),
          )
        expect(Math.min(...gaps, frame.width)).toBeGreaterThan(NUMBER_ROOM)
      }
  })

  it('leaves the numbers where they are at the first threshold', () => {
    for (const sheet of SHEETS)
      for (const { x, width, numberX } of draw(sheet).segments)
        if (width > 0) expect(numberX).toBe(x + frame.inset)
  })
})

describe('viewScores', () => {
  it('says each score, and whether it passes', () => {
    const read = (edits: Record<string, Edit>, threshold = 70) =>
      viewScores(sheetWith(edits), threshold, 'en').map(
        ({ label, value, status }) => `${label} ${value} ${status}`,
      )
    expect(read({})).toEqual([
      'Grounding 0.60 below the threshold',
      'Relevance 0.80 passes',
    ])
    expect(read({}, 60)[0]).toBe('Grounding 0.60 passes')
    expect(read({ 'one-day': 'correct' })[0]).toBe('Grounding 0.80 passes')
  })

  it('has no number when nothing is left', () => {
    const none = Object.fromEntries(
      bus.claims.map(({ id }) => [id, 'remove' as const]),
    )
    for (const locale of LOCALES)
      for (const score of viewScores(sheetWith(none), 70, locale))
        expect(score).toMatchObject({ value: '', isPassing: false })
  })
})

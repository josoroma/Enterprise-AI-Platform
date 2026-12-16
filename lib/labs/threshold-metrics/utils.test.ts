import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { ThresholdMetricsSpec } from '@/lib/labs/schema'
import {
  BOXES,
  FRAMES,
  LINE_TRANSITION,
  THRESHOLDS,
} from '@/lib/labs/threshold-metrics/constants'
import type {
  Frame,
  MarkGroup,
  Plan,
  Point,
  SeasonState,
} from '@/lib/labs/threshold-metrics/types'
import {
  answerLine,
  cheapestThreshold,
  drawLine,
  lineAt,
  lineByKey,
  measure,
  measurePaper,
  moveLine,
  placeName,
  placePlot,
  planSeason,
  roundedPath,
  sortCases,
  startSeason,
  viewSeason,
  waitForLine,
} from '@/lib/labs/threshold-metrics/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('threshold-metrics', 'model-metrics')
const rows = THRESHOLDS.map((tenths) => measure(spec, spec.costs, tenths))
const placeOf = (values: number[], value: number) =>
  THRESHOLDS[values.indexOf(value)]

describe('the thresholds of the season', () => {
  it('cost least at 0.3, with 83.5% accuracy', () => {
    const costs = rows.map(({ cost }) => cost)
    expect(costs).toEqual([
      34_500, 20_400, 18_300, 19_800, 23_100, 27_600, 32_400, 43_200, 48_600,
    ])
    expect(placeOf(costs, Math.min(...costs))).toBe(3)
    expect(rows[2]?.cost).toBe(18_300)
    expect(rows[2]?.accuracy).toBeCloseTo(0.835, 6)
    expect(cheapestThreshold(spec, spec.costs)).toBe(3)
  })

  it('are as accurate at 0.6 as a paper that always says no', () => {
    const paper = measurePaper(spec, spec.costs)
    expect(rows[5]?.accuracy).toBeCloseTo(0.95, 6)
    expect(paper).toEqual({ accuracy: 0.95, recall: 0, cost: 60_000 })
  })

  it('have their best F1 at 0.7, which is not the cheapest', () => {
    const scores = rows.map(({ f1 }) => f1)
    expect(placeOf(scores, Math.max(...scores))).toBe(7)
    expect(Math.max(...scores)).toBeCloseTo(0.56, 2)
  })
})

describe('sortCases', () => {
  it('puts every case in one of the four boxes', () => {
    const total =
      spec.hits.length + spec.others.reduce((sum, count) => sum + count, 0)
    expect(total).toBe(200)
    for (const tenths of THRESHOLDS) {
      const boxes = Object.values(sortCases(spec, tenths))
      expect(boxes.reduce((sum, count) => sum + count, 0)).toBe(total)
    }
  })

  it('counts a case on the line as an alert', () => {
    const cases = { hits: [50], others: [0, 0, 0, 0, 0, 1, 0, 0, 0, 0] }
    expect(sortCases(cases, 5)).toEqual({
      found: 1,
      missed: 0,
      falseAlarms: 1,
      calm: 0,
    })
    expect(sortCases(cases, 6)).toMatchObject({ found: 0, falseAlarms: 0 })
  })
})

describe('measure', () => {
  it('has no division by zero with no alerts', () => {
    const cases = { hits: [10], others: [5, 0, 0, 0, 0, 0, 0, 0, 0, 0] }
    expect(measure(cases, spec.costs, 9)).toMatchObject({
      precision: 0,
      recall: 0,
      f1: 0,
    })
  })
})

describe('moving the line', () => {
  const start = startSeason(spec)

  it('starts where the lesson says, with nothing answered', () => {
    expect(start).toMatchObject({ tenths: 6, isSolved: false, isWrong: false })
  })

  it('stays between 0.1 and 0.9 and remembers where it was', () => {
    expect(moveLine(start, 12)).toMatchObject({ tenths: 9, from: 6 })
    expect(moveLine(start, -3)).toMatchObject({ tenths: 1, from: 6 })
    expect(moveLine(start, 6)).toBe(start)
  })

  it('reaches the goal with only one of the nine answers', () => {
    const right = THRESHOLDS.filter(
      (tenths) => answerLine(moveLine(start, tenths), spec).isSolved,
    )
    expect(right).toEqual([3])
  })

  it('clears a wrong answer but keeps a challenge already met', () => {
    const wrong = answerLine(start, spec)
    expect(wrong).toMatchObject({ isWrong: true, isSolved: false })
    expect(moveLine(wrong, 5).isWrong).toBe(false)
    const solved = answerLine(moveLine(wrong, 3), spec)
    expect(solved).toMatchObject({ isWrong: false, isSolved: true })
    expect(moveLine(solved, 8).isSolved).toBe(true)
    expect(answerLine(moveLine(solved, 8), spec).isSolved).toBe(true)
  })

  it('follows the keys of a slider and leaves the others to the page', () => {
    const keys = ['ArrowLeft', 'ArrowUp', 'Home', 'End', 'Tab']
    expect(keys.map((key) => lineByKey(6, key))).toEqual([5, 7, 1, 9, null])
    expect(lineByKey(9, 'ArrowRight')).toBe(9)
  })

  it('goes to the tenth nearest to a pointer', () => {
    const plot = { left: 100, width: 200 }
    expect(lineAt(100 + 0.44 * 200, plot)).toBe(4)
    expect(lineAt(100 + 0.46 * 200, plot)).toBe(5)
    expect(lineAt(0, plot)).toBe(1)
    expect(lineAt(900, plot)).toBe(9)
    expect(lineAt(50, { left: 0, width: 0 })).toBe(1)
  })
})

/** As many marks as the settings allow, all in the same tenth. */
const crowded: ThresholdMetricsSpec = {
  ...spec,
  words: {
    ...spec.words,
    other: { es: 'Compra de siempre', en: 'Ordinary purchase' },
  },
  hits: Array.from({ length: 20 }, () => 95),
  others: [120, 0, 0, 0, 0, 0, 0, 0, 0, 60],
}

const centers = ({ isHit, path }: MarkGroup, frame: Frame): Point[] =>
  [...path.matchAll(/M([\d.-]+) ([\d.-]+)/g)].map(([, x, y]) => ({
    x: Number(x),
    y: Number(y) + (isHit ? frame.hit.half : 0),
  }))

const numbersIn = (path: string): number[] =>
  (path.match(/-?[\d.]+/g) ?? []).map(Number)

describe.each(Object.entries(FRAMES))('the %s drawing', (_, frame) => {
  const plans = LOCALES.map((locale) => planSeason(frame, spec, locale))
  const plan = planSeason(frame, spec, 'es')
  const marksOf = ({ marks }: Plan, isHit: boolean): Point[] =>
    marks
      .filter((group) => group.isHit === isHit)
      .flatMap((group) => centers(group, frame))

  it('has one mark for each of the 200 cases', () => {
    expect(marksOf(plan, true)).toHaveLength(10)
    expect(marksOf(plan, false)).toHaveLength(190)
  })

  it.each([
    ['the lesson', spec],
    ['a crowded tenth', crowded],
  ])('keeps the marks of %s apart and inside', (_name, cases) => {
    const drawn = planSeason(frame, cases, 'es')
    for (const isHit of [true, false]) {
      const points = marksOf(drawn, isHit)
      const { half } = isHit ? frame.hit : frame.other
      points.forEach((a, index) => {
        for (const b of points.slice(index + 1)) {
          const [x, y] = [Math.abs(a.x - b.x), Math.abs(a.y - b.y)]
          // Diamonds touch along their sides, and dots around their edge.
          expect(isHit ? x + y : Math.hypot(x, y)).toBeGreaterThan(2 * half)
        }
        const [first, last] = isHit
          ? [drawn.upperStep, drawn.upperEnd]
          : [drawn.lowerStart, drawn.lowerStep]
        expect(a.y - half).toBeGreaterThan(first)
        expect(a.y + half).toBeLessThan(last)
      })
    }
  })

  it('has on each side of the line the marks the boxes count', () => {
    const halfLine = 1.25
    for (const tenths of THRESHOLDS) {
      const { x } = drawLine(plan, tenths)
      const { found, missed, falseAlarms, calm } = sortCases(spec, tenths)
      const onSides = (isHit: boolean): number[] => {
        const { half } = isHit ? frame.hit : frame.other
        const points = marksOf(plan, isHit)
        return [
          points.filter((point) => point.x + half < x - halfLine).length,
          points.filter((point) => point.x - half > x + halfLine).length,
        ]
      }
      expect(onSides(true)).toEqual([missed, found])
      expect(onSides(false)).toEqual([calm, falseAlarms])
    }
  })

  it('has a tick on the axis at each place the line can stand', () => {
    const places = Array.from({ length: 11 }, (_, at) => drawLine(plan, at).x)
    const [line, ...ticks] = plan.ruler.split('M').slice(1)
    expect(line).toBe(`${places[0]} ${plan.axis}H${places[10]}`)
    expect(ticks.map(parseFloat)).toEqual(places)
  })

  it('keeps the line, its handle and the boxes inside', () => {
    for (const tenths of THRESHOLDS) {
      const { path, boxes, handle } = drawLine(plan, tenths)
      expect(handle - frame.handle.width / 2).toBeGreaterThanOrEqual(0)
      expect(handle + frame.handle.width / 2).toBeLessThanOrEqual(frame.width)
      for (const shape of [path, ...Object.values(boxes)]) {
        const numbers = numbersIn(shape)
        expect(numbers.every(Number.isFinite)).toBe(true)
        numbers.forEach((value, index) => {
          expect(value).toBeGreaterThanOrEqual(0)
          expect(value).toBeLessThanOrEqual(
            index % 2 === 0 ? frame.width : plan.height,
          )
        })
      }
    }
  })

  it('never shows half of the 0 or the 1 beside its label', () => {
    // Figtree's 0 is 0.65 as wide as its size. The focus ring adds 5 to each
    // side of the label, and its round ends take 1.5 at the height of a number.
    const digit = frame.fontSize * 0.65
    const { zero, one } = plan.ends
    for (const tenths of THRESHOLDS) {
      const { handle } = drawLine(plan, tenths)
      const half = frame.handle.width / 2
      for (const [left, right] of [
        [zero - digit, zero],
        [one, one + digit],
      ] as const) {
        const isClear = right < handle - half - 5 || left > handle + half + 5
        const isHidden =
          left > handle - half + 1.5 && right < handle + half - 1.5
        expect(isClear || isHidden, `${left} at ${tenths}`).toBe(true)
      }
    }
  })

  it('always writes a shape with the same commands, so it can move', () => {
    const commands = (path: string) => path.replace(/[^A-Za-z]/g, '')
    const all = THRESHOLDS.map((tenths) => drawLine(plan, tenths))
    expect(new Set(all.map(({ path }) => commands(path))).size).toBe(1)
    for (const { id } of BOXES)
      expect(
        new Set(all.map(({ boxes }) => commands(boxes[id]))).size,
        id,
      ).toBe(1)
  })

  it('writes each name inside its box, clear of the marks', () => {
    const longest = { es: 'Compra fraudulenta', en: 'Suspicious payment' }
    const words = { ...spec.words, hit: longest, other: longest }
    const long = planSeason(frame, { ...spec, words }, 'es')
    for (const drawn of [...plans, long])
      for (const { id, isHit } of BOXES) {
        const { wordsY } = placeName(drawn, id, '190')
        const lines = drawn.words[isHit ? 'hit' : 'other'].length
        const end = wordsY + (lines - 1) * frame.lineHeight
        const isSide = frame.label === 0
        const limit = isHit
          ? isSide
            ? drawn.upperEnd
            : drawn.upperStep
          : drawn.bottom
        expect(end + frame.fontSize * 0.25).toBeLessThan(limit)
      }
  })

  it('tells the page where the plot is', () => {
    const { margin, tenth, width } = frame
    const place = placePlot(plan, '--here')
    expect(parseFloat(place['--here-left'] ?? '')).toBeCloseTo(
      (margin / width) * 100,
      1,
    )
    expect(parseFloat(place['--here-width'] ?? '')).toBeCloseTo(
      ((10 * tenth) / width) * 100,
      1,
    )
  })

  it('lets the reader hold the whole label on the line', () => {
    const place = placePlot(plan, '--here')
    const units = (name: string, all: number) =>
      (parseFloat(place[`--here-${name}`] ?? '') / 100) * all
    const reach = units('reach', 10 * frame.tenth) / 2
    for (const tenths of THRESHOLDS) {
      const { x, handle } = drawLine(plan, tenths)
      const half = frame.handle.width / 2
      expect(x - reach).toBeLessThanOrEqual(handle - half + 0.1)
      expect(x + reach).toBeGreaterThanOrEqual(handle + half - 0.1)
    }
    const { axis, upperStep, lowerStep } = plan
    expect(upperStep + units('axis', lowerStep - upperStep)).toBeCloseTo(
      axis,
      1,
    )
  })
})

describe('the text of the drawings', () => {
  it('is 12px or more at the narrowest width each one has', () => {
    // 254px on a 320px screen, and 672px where the wide one starts.
    const scale = (frame: Frame, pixels: number) => pixels / frame.width
    expect(
      FRAMES.narrow.fontSize * scale(FRAMES.narrow, 254),
    ).toBeGreaterThanOrEqual(12)
    expect(
      FRAMES.wide.fontSize * scale(FRAMES.wide, 672),
    ).toBeGreaterThanOrEqual(12)
  })
})

describe('roundedPath', () => {
  it('rounds a corner only as far as its shortest side allows', () => {
    const corners = [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 4, y: 40 },
    ]
    expect(roundedPath(corners, 10, false)).toBe(
      'M0 0Q0 0 0 0L2 0Q4 0 4 2L4 40Q4 40 4 40',
    )
  })

  it('leaves a corner sharp when two places are the same', () => {
    const corners = [
      { x: 0, y: 0 },
      { x: 9, y: 0 },
      { x: 9, y: 0 },
      { x: 9, y: 9 },
    ]
    expect(roundedPath(corners, 2, true)).not.toContain('NaN')
  })
})

describe('waitForLine', () => {
  it('turns the marks in the order the line passes them', () => {
    const left = { tenths: 2, from: 6 }
    const waits = [5, 4, 3, 2].map((tenth) => waitForLine(tenth, left))
    expect(waits[0]).toBe(0)
    expect(waits).toEqual([...waits].sort((a, b) => a - b))
    expect(Math.max(...waits)).toBeLessThan(LINE_TRANSITION.duration)
    const right = { tenths: 6, from: 2 }
    expect([2, 3, 4, 5].map((tenth) => waitForLine(tenth, right))).toEqual(
      waits,
    )
  })

  it('does not wait for a short move or a mark the line did not pass', () => {
    expect(waitForLine(5, { tenths: 5, from: 6 })).toBe(0)
    expect(waitForLine(9, { tenths: 2, from: 6 })).toBe(0)
    expect(waitForLine(1, { tenths: 2, from: 6 })).toBe(0)
    expect(waitForLine(3, { tenths: 6, from: null })).toBe(0)
  })
})

describe('what the lab says', () => {
  const start = startSeason(spec)
  const at = (tenths: number, change: Partial<SeasonState> = {}) => ({
    ...start,
    tenths,
    ...change,
  })

  it.each(LOCALES)('leaves no slot empty in %s', (locale) => {
    for (const tenths of THRESHOLDS)
      for (const change of [
        {},
        { isPaper: true },
        { isWrong: true },
        { isSolved: true },
      ]) {
        const view = viewSeason(spec, at(tenths, change), locale)
        expect(JSON.stringify(view)).not.toMatch(/\{\w+\}|NaN|undefined/)
      }
  })

  it('reads the season at 0.6', () => {
    expect(viewSeason(spec, at(6), 'es').reading).toBe(
      'Con el umbral en 0.6, el modelo avisa 12 veces: 6 con razón y 6 sin ella. Se le escapan 4 de los 10 días que importan. La temporada cuesta 27,600 dólares.',
    )
    expect(viewSeason(spec, at(6), 'en').reading).toBe(
      'With the threshold at 0.6, the model gives 12 alerts: 6 right and 6 false. It misses 4 of the 10 days that matter. The season costs $27,600.',
    )
  })

  it('counts one case and none in their own words', () => {
    const reading = (tenths: number) =>
      viewSeason(spec, at(tenths), 'es').reading
    expect(reading(3)).toContain('Se le escapa 1 de los 10')
    expect(reading(2)).toContain('No se le escapa ninguno de los 10')
    const rare = { ...spec, hits: [95, 10, 10, 10, 10] }
    const once = viewSeason(rare, at(9), 'es')
    expect(once.reading).toContain('avisa una vez, sin falsas alarmas.')
    expect(once.metrics[1]?.detail).toBe('1 de 1 aviso')
    expect(viewSeason(rare, at(9), 'en').reading).toContain(
      'gives 1 alert, with no false alarms.',
    )
  })

  it('does not count false alarms when there are none', () => {
    expect(viewSeason(spec, at(9), 'es').reading).toBe(
      'Con el umbral en 0.9, el modelo avisa 2 veces, sin falsas alarmas. Se le escapan 8 de los 10 días que importan. La temporada cuesta 48,600 dólares.',
    )
    const quiet = { ...spec, hits: [10, 10, 10, 10, 10] }
    const never = viewSeason(quiet, at(9), 'es')
    expect(never.reading).toContain('el modelo no avisa nunca.')
    expect(never.metrics[1]?.value).toBe('—')
  })

  it('compares with the paper, which is as accurate at 0.6', () => {
    const same = viewSeason(spec, at(6, { isPaper: true }), 'es')
    expect(same.reading).toBe(
      'Con el umbral en 0.6, el modelo acierta el 95% de los días, igual que un papel que siempre dice que no. Al papel se le escapan los 10 que importan, y al modelo, 4.',
    )
    expect(same.metrics.map(({ value, paper }) => [value, paper])).toEqual([
      ['95%', '95%'],
      ['50%', 'nunca avisa'],
      ['60%', '0%'],
      ['0.55', '0.00'],
    ])
    expect(same.boxes.map(({ note }) => note)).toEqual([
      'papel: 10',
      'papel: 0',
      'papel: 190',
      'papel: 0',
    ])
    expect(same.picture).toContain('El papel deja los 200 días sin aviso')
    expect(viewSeason(spec, at(3, { isPaper: true }), 'en').reading).toBe(
      'With the threshold at 0.3, the model is right on 83.5% of the days, and the paper on 95%. The season costs $18,300 with the model and $60,000 with the paper.',
    )
  })

  it('shows what the last move changed in each box', () => {
    const notes = (tenths: number, from: number | null) =>
      viewSeason(spec, at(tenths, { from }), 'es').boxes.map(({ note }) => note)
    expect(notes(6, null)).toEqual([null, null, null, null])
    expect(notes(3, 4)).toEqual(['−1', '+1', '−14', '+14'])
    expect(notes(9, 8)).toEqual(['+1', '−1', '+1', '−1'])
  })

  it('splits the cost into alerts and misses', () => {
    const { total, parts, alerts, perMiss, missed } = viewSeason(
      spec,
      at(6),
      'en',
    ).cost
    expect(total).toBe('$27,600')
    expect(parts.map(({ name, sum }) => `${name}: ${sum}`)).toEqual([
      'Close the nets: 12 × $300 = $3,600',
      'Hail with no alert: 4 × $6,000 = $24,000',
    ])
    expect(alerts + perMiss * missed).toBeCloseTo(27_600 / 60_000, 6)
    expect(viewSeason(spec, at(6), 'es').cost.parts[1]?.sum).toBe(
      '4 × 6,000 = 24,000',
    )
  })

  it('never draws a bar longer than its track', () => {
    for (const tenths of THRESHOLDS) {
      const { alerts, perMiss, missed } = viewSeason(
        spec,
        at(tenths),
        'es',
      ).cost
      expect(alerts + perMiss * missed).toBeLessThanOrEqual(1)
    }
  })

  it('says why a wrong answer is wrong, and why the right one is right', () => {
    const wrong = viewSeason(spec, at(6, { isWrong: true }), 'en')
    expect(wrong.reading).toBe(
      'There is a cheaper threshold than 0.6. See which part of the cost is larger here: the alerts, at $3,600, or the missed cases, at $24,000.',
    )
    // The line can be anywhere by now: the text keeps talking of the answer.
    const solved = viewSeason(spec, at(8, { isSolved: true }), 'es')
    expect(solved.goal).toBe(
      'Con 0.3, la temporada cuesta menos que con cualquier otro umbral: 18,300 dólares. Ahí la exactitud es del 83.5%. El papel acierta más, el 95% de las veces, y cuesta 60,000 dólares.',
    )
  })
})

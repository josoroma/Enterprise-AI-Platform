import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  COMPLEXITIES,
  DOT_RADIUS,
  ERROR_FRAMES,
  MAX_COMPLEXITY,
  PLOT_FRAMES,
} from '@/lib/labs/curve-fitter/constants'
import { curveFitterIssues } from '@/lib/labs/curve-fitter/issues'
import type { FitState } from '@/lib/labs/curve-fitter/types'
import {
  answerFit,
  bendCurve,
  bestComplexity,
  describeErrors,
  describeGoal,
  describePlot,
  drawErrors,
  drawPlot,
  fit,
  formatMiss,
  judgeFit,
  measureFit,
  missByComplexity,
  nameComplexity,
  readFit,
  showFresh,
  startFit,
  traceCurve,
} from '@/lib/labs/curve-fitter/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('curve-fitter', 'training-inference-and-fit')
const { axes, known, fresh } = spec
const misses = missByComplexity(known, fresh, axes.x)

/** The state after the slider stops at each of these, one after another. */
const visit = (...complexities: number[]): FitState =>
  complexities.reduce(bendCurve, startFit())

describe('the ice cream curve', () => {
  it('has no issue in its proof', () => {
    expect(curveFitterIssues(spec)).toEqual([])
  })

  it('gets closer to the known days with each bend', () => {
    expect(misses.map((miss) => miss.known)).toEqual([
      32.3, 31.5, 17.3, 11.5, 10.4, 7.3, 7.1, 1.8, 0,
    ])
  })

  it('is closest to the fresh days at 3 and far from them at 9', () => {
    expect(misses.map((miss) => miss.fresh)).toEqual([
      38.8, 35, 11.7, 15.8, 18.9, 27.9, 30.7, 54.8, 65.7,
    ])
    expect(bestComplexity(misses)).toBe(3)
  })

  it('says what each complexity does', () => {
    expect(COMPLEXITIES.map((at) => judgeFit(misses, at))).toEqual([
      'too-simple',
      'too-simple',
      'best',
      'follows-noise',
      'follows-noise',
      'follows-noise',
      'follows-noise',
      'memorized',
      'memorized',
    ])
  })

  it('answers 297 at 30 degrees with the best curve', () => {
    expect(Math.round(fit(known, 3, axes.x)(30))).toBe(297)
  })

  it('never turns more often than its name says', () => {
    const traces = COMPLEXITIES.map((at) => traceCurve(spec, at))
    traces.forEach(({ turns }, index) =>
      expect(turns).toBeLessThanOrEqual(index),
    )
    expect(traces[0]).toEqual({ turns: 0, leaves: false })
    expect(traces[2]).toEqual({ turns: 2, leaves: false })
    expect(traces[8]).toEqual({ turns: 6, leaves: true })
  })
})

describe('fit', () => {
  it('goes through ten known points at the top complexity', () => {
    const curve = fit(known, MAX_COMPLEXITY, axes.x)
    for (const { x, y } of known)
      expect(Math.abs(curve(x) - y)).toBeLessThan(0.1)
  })

  it('is finite along the whole axis with 14 points', () => {
    const points = Array.from({ length: 14 }, (_, index) => ({
      x: axes.x.min + ((axes.x.max - axes.x.min) * index) / 13,
      y: (index * 37) % 90,
    }))
    const { curve, known: marks } = drawPlot(
      { ...spec, known: points },
      { complexity: MAX_COMPLEXITY, showsFresh: true },
      PLOT_FRAMES.narrow,
      'es',
    )
    expect(curve).not.toMatch(/NaN|Infinity|undefined/)
    expect(marks.flatMap(({ x, y, onCurve }) => [x, y, onCurve])).toSatisfy(
      (places: number[]) => places.every(Number.isFinite),
    )
  })
})

describe('the challenge', () => {
  it('is open at the start', () => {
    expect(startFit()).toEqual({
      complexity: 1,
      tried: [1],
      showsFresh: false,
      guess: null,
      solved: false,
    })
  })

  it('is not met by passing over the answer', () => {
    const passed = [2, 3, 4, 3].reduce(bendCurve, showFresh(startFit()))
    expect(passed.complexity).toBe(3)
    expect(passed.solved).toBe(false)
  })

  it('takes no answer while the fresh points are hidden', () => {
    const state = visit(2, 3)
    expect(answerFit(state, misses)).toBe(state)
  })

  it('is met at 3 and stays met', () => {
    const solved = answerFit(showFresh(visit(2, 3)), misses)
    expect(solved.solved).toBe(true)
    const moved = bendCurve(solved, 9)
    expect(moved).toMatchObject({ solved: true, guess: null })
    expect(answerFit(moved, misses)).toMatchObject({ solved: true, guess: 9 })
  })

  it.each(COMPLEXITIES.filter((at) => at !== 3))('is not met at %i', (at) => {
    const state = answerFit(showFresh(visit(at)), misses)
    expect(state).toMatchObject({ solved: false, guess: at })
  })

  it('takes a wrong answer back when the slider moves', () => {
    const wrong = answerFit(showFresh(visit(5)), misses)
    expect(bendCurve(wrong, 5)).toBe(wrong)
    expect(bendCurve(wrong, 4).guess).toBeNull()
  })
})

describe.each(Object.entries(PLOT_FRAMES))('the %s plot', (_, frame) => {
  const plots = COMPLEXITIES.map((complexity) =>
    drawPlot(spec, { complexity, showsFresh: true }, frame, 'es'),
  )

  it('keeps every point and every number inside', () => {
    const { box, width, height, fontSize } = frame
    expect(box.left + box.width).toBeLessThanOrEqual(width)
    // Two lines of text go under the box: the numbers and the axis label.
    expect(height - box.top - box.height).toBeGreaterThan(fontSize * 2.4)
    for (const { known: filled, fresh: hollow, xTicks, yTicks } of plots) {
      for (const { x, y } of [...filled, ...hollow]) {
        expect(x).toBeGreaterThan(DOT_RADIUS)
        expect(x).toBeLessThan(box.width - DOT_RADIUS)
        expect(y).toBeGreaterThan(DOT_RADIUS)
        expect(y).toBeLessThan(box.height - DOT_RADIUS)
      }
      expect(xTicks.map(({ label }) => label)).toEqual(['10', '20', '30'])
      expect(yTicks.map(({ label }) => label)).toEqual([
        '0',
        '100',
        '200',
        '300',
      ])
      // A digit is about 0.6 of the size of the text.
      for (const { label } of yTicks)
        expect(label.length * fontSize * 0.6 + 6).toBeLessThan(box.left + 1)
    }
  })

  it('draws the curve from one side to the other with the same pieces', () => {
    const shapes = plots.map(({ curve }) => curve.replace(/-?[\d.]+/g, '#'))
    expect(new Set(shapes).size).toBe(1)
    for (const { curve } of plots) {
      expect(curve).not.toMatch(/NaN|Infinity|undefined|e/)
      expect(curve.startsWith('M0 ')).toBe(true)
      expect(curve).toContain(`L${frame.box.width} `)
    }
  })

  it('shortens the lines to the known points until none is left', () => {
    const longest = plots.map(({ known: marks }) =>
      Math.max(...marks.map(({ y, onCurve }) => Math.abs(y - onCurve))),
    )
    expect(longest[0]).toBeGreaterThan(25)
    expect(longest[8]).toBeLessThan(0.15)
  })

  it('says where the curve leaves the box next to a point', () => {
    const exits = plots.map(({ known: filled, fresh: hollow }) =>
      [...filled, ...hollow].flatMap(({ exit }) => exit ?? []),
    )
    expect(exits).toEqual([[], [], [], [], [], [], [], [], ['bottom']])
  })

  it('tells the top of the box from the bottom', () => {
    const low = { ...axes, y: { ...axes.y, max: 250 } }
    const state = { complexity: 3, showsFresh: false }
    const { known: marks } = drawPlot(
      { ...spec, axes: low },
      state,
      frame,
      'es',
    )
    const curve = fit(known, 3, axes.x)
    expect(marks.map(({ exit }) => exit)).toEqual(
      known.map(({ x }) => (curve(x) > 250 ? 'top' : null)),
    )
    expect(marks.some(({ exit }) => exit === 'top')).toBe(true)
  })

  it('holds no fresh point until the reader asks', () => {
    const state = { complexity: 3, showsFresh: false }
    expect(drawPlot(spec, state, frame, 'es').fresh).toEqual([])
  })
})

describe.each(Object.entries(ERROR_FRAMES))(
  'the %s error chart',
  (_, frame) => {
    it('stands its columns where the thumb of the slider stops', () => {
      const { columns } = drawErrors(misses, startFit(), frame)
      const first = columns[0]?.x ?? 0
      const last = columns.at(-1)?.x ?? 0
      // The thumb stops 12px from each side, and a wide drawing grows a little.
      expect(Math.abs(first - 12)).toBeLessThan(1)
      expect(Math.abs(frame.width - last - 12)).toBeLessThan(1)
      expect(columns[4]?.x).toBeCloseTo(frame.width / 2, 0)
    })

    it('shows only what the reader tried', () => {
      const { known: trail, fresh: hidden } = drawErrors(
        misses,
        visit(2, 5, 6),
        frame,
      )
      expect(hidden).toBeNull()
      expect(trail.past.map(({ complexity }) => complexity)).toEqual([1, 2, 5])
      expect(trail.links.map(({ complexity }) => complexity)).toEqual([1, 5])
    })

    it('does not move the known errors when the fresh ones appear', () => {
      const state = visit(2, 3)
      expect(drawErrors(misses, showFresh(state), frame).known).toEqual(
        drawErrors(misses, state, frame).known,
      )
    })

    it('keeps the worst error and no error inside', () => {
      const { known: best, fresh: worst } = drawErrors(
        misses,
        showFresh(visit(9)),
        frame,
      )
      expect(worst?.now.y).toBeGreaterThan(DOT_RADIUS + 1)
      expect(best.now.y).toBe(frame.box.top + frame.box.height)
      expect(best.now.y + DOT_RADIUS).toBeLessThan(frame.height)
    })

    it('shows every complexity once the challenge is met', () => {
      const solved = answerFit(showFresh(visit(3)), misses)
      const { fresh: trail } = drawErrors(misses, solved, frame)
      expect(trail?.past).toHaveLength(COMPLEXITIES.length - 1)
      expect(trail?.links).toHaveLength(COMPLEXITIES.length - 1)
      const heights = [trail?.now, ...(trail?.past ?? [])].map((dot) => dot?.y)
      expect(Math.max(...heights.map(Number))).toBe(trail?.now.y)
    })
  },
)

it('writes at 12px or more on a 320px phone', () => {
  // A 320px page leaves 254px for the narrow drawings, and 600px is the least
  // the two wide ones share.
  for (const { width, fontSize } of [PLOT_FRAMES.narrow, ERROR_FRAMES.narrow])
    expect((fontSize * 254) / width).toBeGreaterThan(11.8)
  expect(PLOT_FRAMES.wide.width + ERROR_FRAMES.wide.width).toBe(640)
  expect((PLOT_FRAMES.wide.fontSize * 600) / 640).toBeGreaterThan(12)
})

describe('the words', () => {
  it('names each complexity, with one bend in the singular', () => {
    expect([1, 2, 3, 9].map((at) => nameComplexity(at, 'es'))).toEqual([
      '1: línea recta',
      '2: hasta 1 vuelta',
      '3: hasta 2 vueltas',
      '9: hasta 8 vueltas',
    ])
    expect([1, 2, 3].map((at) => nameComplexity(at, 'en'))).toEqual([
      '1: straight line',
      '2: up to 1 bend',
      '3: up to 2 bends',
    ])
  })

  it('writes one decimal, and no error as 0', () => {
    expect(formatMiss(35, 'es')).toBe('35.0')
    expect(formatMiss(0, 'en')).toBe('0')
  })

  it('keeps the new error to itself until the reader asks', () => {
    const state = visit(3)
    for (const locale of LOCALES) {
      expect(readFit(spec, misses, state, locale)).not.toContain('11.7')
      expect(describeErrors(spec, misses, state, locale)).not.toContain('11.7')
      expect(measureFit(spec, misses, state, locale)[1].value).toBeNull()
    }
  })

  it('says what is on screen at each complexity', () => {
    const read = (at: number) =>
      readFit(spec, misses, showFresh(visit(at)), 'es')
    expect(readFit(spec, misses, startFit(), 'es')).toBe(
      'En promedio, la curva se equivoca en 32.3 helados con los días que ya vio. Falta saber qué hace con los otros.',
    )
    expect(read(1)).toBe(
      'En promedio, la curva se equivoca en 32.3 helados con los días que vio y en 38.8 con los nuevos. No alcanza a seguir la forma de los datos.',
    )
    expect(read(3)).toContain('Compare con las complejidades de al lado.')
    expect(read(4)).toContain('11.5 helados con los días que vio y en 15.8')
    expect(read(7)).toContain('Empezó a seguir detalles')
    expect(read(9)).toContain('en 0 helados')
    expect(read(9)).toContain('más que una línea recta')
  })

  it('says what was wrong with an answer', () => {
    const answer = (...path: number[]) =>
      readFit(spec, misses, answerFit(showFresh(visit(...path)), misses), 'en')
    expect(answer(2, 3, 4)).toContain('lowest empty circle')
    expect(answer(5)).toContain('You have not tried it yet.')
  })

  it('sends whoever answers early to the curve that memorizes', () => {
    const read = (state: FitState) => readFit(spec, misses, state, 'en')
    const solved = answerFit(showFresh(visit(2, 3)), misses)
    const both =
      'On average, the curve misses the days it saw by 17.3 ice creams and the new ones by 11.7.'
    expect(read(solved)).toBe(
      `${both} Now raise the complexity to 9 and watch where the curve goes.`,
    )
    expect(read(bendCurve(solved, 9))).toContain('learned the others by heart')
    expect(read([9, 3].reduce(bendCurve, solved))).toBe(both)
  })

  it('tells next to the button that an answer was wrong', () => {
    const { hint } = describeGoal(
      spec,
      misses,
      answerFit(showFresh(visit(9)), misses),
      'es',
    )
    expect(hint).toContain('No es la 9.')
  })

  it.each(LOCALES)('leaves no slot open in %s', (locale) => {
    for (const at of COMPLEXITIES)
      for (const state of [visit(at), showFresh(visit(at))])
        for (const now of [state, answerFit(state, misses)]) {
          const { text, hint } = describeGoal(spec, misses, now, locale)
          const words = [
            text,
            hint,
            readFit(spec, misses, now, locale),
            describePlot(spec, now, locale),
            describeErrors(spec, misses, now, locale),
          ].join(' ')
          expect(words).not.toMatch(/[{}]|undefined|NaN/)
        }
  })

  it('describes both drawings as they are', () => {
    const state = showFresh(visit(2, 9))
    expect(describePlot(spec, state, 'es')).toBe(
      'Gráfico con 10 días conocidos y 10 nuevos. Eje horizontal: Temperatura máxima (°C). Eje vertical: Helados vendidos. Curva de complejidad 9: hasta 8 vueltas. Veces que cambia entre subir y bajar: 6. Un tramo se sale del gráfico.',
    )
    expect(describeErrors(spec, misses, state, 'en')).toBe(
      'Average error of each complexity tried, in ice creams. Complexity 1: 32.3 on the known ones and 38.8 on the new ones. Complexity 2: 31.5 on the known ones and 35.0 on the new ones. Complexity 9: 0 on the known ones and 65.7 on the new ones.',
    )
  })
})

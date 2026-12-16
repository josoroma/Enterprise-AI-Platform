import { describe, expect, it } from 'vitest'

import type {
  ExplainerState,
  Reasons,
  Values,
} from '@/lib/labs/decision-explainer/types'
import {
  backToCase,
  biggestLoss,
  changedInputs,
  changeFact,
  guessRange,
  highestScore,
  isYes,
  missingPoints,
  openReasons,
  pointsOf,
  pointsRange,
  scoreOf,
  settle,
  startExplainer,
} from '@/lib/labs/decision-explainer/utils'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const spec = labSample('decision-explainer', 'transparency-and-explainability')
const { inputs, threshold } = spec

const inputOf = (id: string) => {
  const input = inputs.find((one) => one.id === id)
  if (!input) throw new Error(`No input is called ${id}`)
  return input
}

/** Changes facts one after another, with the reasons as they are. */
const change = (state: ExplainerState, values: Values) =>
  Object.entries(values).reduce(
    (current, [id, value]) =>
      settle(spec, changeFact(spec, current, id, value)),
    state,
  )

const open = (state: ExplainerState, reasons: Reasons = 'exact') =>
  openReasons(spec, state, reasons)

describe('the drought claim', () => {
  it.each<[string, Values, number]>([
    ['as it was sent', {}, 32],
    ['with four photos', { photos: 4 }, 42],
    ['with the certificate', { certificate: true }, 38],
    ['with ten hectares', { plot: 10 }, 38],
    ['with the date corrected', { season: true }, 52],
    [
      'with four photos and the certificate',
      { photos: 4, certificate: true },
      48,
    ],
  ])('%s', (_, values, score) => {
    expect(scoreOf(inputs, values)).toBe(score)
  })

  it('is paid with one change only, or with several', () => {
    expect(scoreOf(inputs, { season: true })).toBeGreaterThan(threshold)
    expect(
      scoreOf(inputs, { photos: 4, certificate: true }),
    ).toBeGreaterThanOrEqual(threshold)
  })

  it('is paid from the threshold, not only above it', () => {
    const values = { photos: 4, plot: 7 }
    expect(scoreOf(inputs, values)).toBe(threshold)
    expect(isYes(spec, values)).toBe(true)
    expect(isYes(spec, { photos: 4, plot: 6 })).toBe(false)
  })

  it('counts what cannot change the same whatever the reader sends', () => {
    expect(pointsOf(inputOf('town'), { town: true })).toBe(-6)
  })

  it('reaches its top with everything that can change', () => {
    expect(highestScore(inputs)).toBe(
      scoreOf(inputs, { photos: 4, certificate: true, season: true, plot: 10 }),
    )
  })

  it('knows how far each fact can go', () => {
    expect(pointsRange(inputOf('photos'))).toEqual({ low: 0, high: 20 })
    expect(pointsRange(inputOf('season'))).toEqual({ low: 0, high: 20 })
    // Not changeable, so it stays where it is.
    expect(pointsRange(inputOf('delay'))).toEqual({ low: -9, high: -9 })
  })

  it('misses what a yes would bring, and nothing once it is a yes', () => {
    expect(missingPoints(inputOf('season'), {})).toBe(20)
    expect(missingPoints(inputOf('season'), { season: true })).toBe(0)
    expect(missingPoints(inputOf('photos'), { photos: 0 })).toBe(0)
  })

  it('points to the date as the biggest loss until it is corrected', () => {
    expect(biggestLoss(inputs, {})?.id).toBe('season')
    expect(
      biggestLoss(inputs, { photos: 4, certificate: true, plot: 10 })?.id,
    ).toBe('season')
    expect(biggestLoss(inputs, { season: true, photos: 0 })?.id).toBe('photos')
  })
})

describe('guessRange', () => {
  it('puts the smaller end first, also below zero', () => {
    expect(guessRange(-9)).toEqual({ from: -13, to: -5 })
    expect(guessRange(20)).toEqual({ from: 12, to: 28 })
  })

  it.each([
    [33, 20, 46],
    [10, 6, 14],
    [4, 2, 6],
    [-6, -8, -4],
    [6, 4, 8],
  ])('gives for %i points from %i to %i', (points, from, to) => {
    expect(guessRange(points)).toEqual({ from, to })
  })

  it('never gives the number away, however small it is', () => {
    expect(guessRange(1)).toEqual({ from: 0, to: 2 })
    expect(guessRange(-1)).toEqual({ from: -2, to: 0 })
    for (let points = -50; points <= 50; points += 1) {
      if (points === 0) continue
      const { from, to } = guessRange(points)
      expect(from).toBeLessThan(points)
      expect(to).toBeGreaterThan(points)
    }
    expect(guessRange(0)).toEqual({ from: 0, to: 0 })
  })
})

describe('changing facts', () => {
  it('ignores a fact that cannot change, and a value that is the same', () => {
    const start = startExplainer()
    expect(changeFact(spec, start, 'dry-days', 40)).toBe(start)
    expect(changeFact(spec, start, 'town', true)).toBe(start)
    expect(changeFact(spec, start, 'photos', 2)).toBe(start)
    expect(changeFact(spec, start, 'nothing', 2)).toBe(start)
  })

  it('counts a slider that keeps moving as one try', () => {
    const dragged = change(
      change(change(startExplainer(), { plot: 5 }), { plot: 6 }),
      { plot: 7 },
    )
    expect(dragged.tries).toBe(1)
    expect(change(dragged, { photos: 3 }).tries).toBe(2)
  })

  it('counts every turn of a switch', () => {
    const on = change(startExplainer(), { certificate: true })
    expect(change(on, { certificate: false }).tries).toBe(2)
  })

  it('stops counting once the reasons are open', () => {
    const state = open(change(startExplainer(), { photos: 4 }))
    expect(change(state, { plot: 10 }).tries).toBe(1)
  })

  it('gives an answer to every change while closed, and only to a different one while open', () => {
    const closed = change(startExplainer(), { photos: 4, plot: 5 })
    expect(closed.answers).toBe(2)
    const opened = open(startExplainer())
    expect(change(opened, { photos: 4 }).answers).toBe(0)
    expect(change(opened, { season: true }).answers).toBe(1)
  })

  it('sees a fact as changed only while it is not what was sent', () => {
    const there = change(startExplainer(), { photos: 4, season: true })
    expect(changedInputs(inputs, there.values).map(({ id }) => id)).toEqual([
      'photos',
      'season',
    ])
    const back = change(there, { photos: 2, season: false })
    expect(changedInputs(inputs, back.values)).toEqual([])
  })
})

describe('the challenge', () => {
  it('is not met by getting paid with the reasons closed', () => {
    const paid = change(startExplainer(), { season: true })
    expect(isYes(spec, paid.values)).toBe(true)
    expect(paid.isMet).toBe(false)
    // The reader now sees which line it was.
    expect(open(paid).isMet).toBe(true)
  })

  it('is not met with two changes, whichever they are', () => {
    const two = change(open(startExplainer()), { photos: 4, certificate: true })
    expect(isYes(spec, two.values)).toBe(true)
    expect(two.isMet).toBe(false)
    expect(
      change(open(startExplainer()), { photos: 3, season: true }).isMet,
    ).toBe(false)
  })

  it.each(['exact', 'approximate'] as const)(
    'is met with the %s reasons and one fact corrected',
    (reasons) => {
      const state = open(startExplainer(), reasons)
      expect(change(state, { season: true }).isMet).toBe(true)
    },
  )

  it('is met when undoing the other changes leaves only one', () => {
    const two = change(open(startExplainer()), { photos: 4, season: true })
    expect(change(two, { photos: 2 }).isMet).toBe(true)
  })

  it('is not met by a slider that passes over the answer', () => {
    const two = change(open(startExplainer()), { photos: 4, season: true })
    const passing = changeFact(spec, two, 'photos', 2)
    expect(changedInputs(inputs, passing.values)).toHaveLength(1)
    expect(passing.isMet).toBe(false)
    const released = settle(spec, changeFact(spec, passing, 'photos', 0))
    expect(released.isMet).toBe(false)
  })

  it('stays met afterwards', () => {
    const met = change(open(startExplainer()), { season: true })
    expect(change(met, { season: false }).isMet).toBe(true)
    expect(openReasons(spec, met, 'none').isMet).toBe(true)
    expect(backToCase(spec, met).isMet).toBe(true)
  })

  it('goes back to the case with the reasons as they were', () => {
    const state = change(open(startExplainer()), { season: true, plot: 8 })
    expect(backToCase(spec, state)).toMatchObject({
      values: {},
      reasons: 'exact',
      tries: 0,
      moved: null,
      // The answer is a no again, so another paper comes out.
      answers: state.answers + 1,
    })
  })

  it('can be met and is not met at the start, in every lesson', () => {
    const uses = LAB_USES.flatMap(({ spec: lab }) =>
      lab.id === 'decision-explainer' ? [lab] : [],
    )
    expect(uses.length).toBeGreaterThan(0)
    for (const lab of uses) {
      const start = openReasons(lab, startExplainer(), 'exact')
      expect(start.isMet).toBe(false)
      const met = lab.inputs.flatMap((input) => {
        if (input.kind === 'fixed') return []
        const best =
          input.kind === 'yes-no'
            ? !input.value
            : input.weight > 0
              ? input.max
              : input.min
        const after = settle(lab, changeFact(lab, start, input.id, best))
        return after.isMet ? [input.id] : []
      })
      expect(met).toHaveLength(1)
    }
  })
})

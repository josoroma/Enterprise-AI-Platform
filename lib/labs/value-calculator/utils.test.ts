import { describe, expect, it } from 'vitest'

import type { MonthState } from '@/lib/labs/value-calculator/types'
import {
  answerOf,
  answerShare,
  cheapestFrom,
  cheapestOf,
  isAtStart,
  monthOf,
  monthsOf,
  moveLevel,
  paybackMonth,
  paybackOf,
  resetLevels,
  startMonth,
  stopsOf,
} from '@/lib/labs/value-calculator/utils'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const spec = labSample('value-calculator', 'genai-for-business')
const { options, volume, personCents } = spec
const [today, modelA, modelB] = options
if (!today || !modelA || !modelB)
  throw new Error('The sample has three options')

const start = startMonth(spec)

const totalOf = (option: typeof today) =>
  monthOf(option, volume.start, personCents.start / 100).total

const totals = (state: MonthState) =>
  monthsOf(spec, state).map(({ total }) => total)

describe('the questions of the school', () => {
  it('cost less the more a model solves', () => {
    expect(totalOf(today)).toBeCloseTo(3600, 6)
    expect(totalOf(modelA)).toBeCloseTo(1852, 6)
    expect(totalOf(modelB)).toBeCloseTo(1180, 6)
    expect(totals(start)).toEqual([3600, 1852, 1180])
  })

  it('depend on what is solved, not on the price of an attempt', () => {
    expect(totalOf({ ...modelB, perCase: 0.1 })).toBeCloseTo(1180 + 60, 6)
    expect(totalOf({ ...modelB, solved: 70 })).toBeCloseTo(1180 + 360, 6)
    expect(totals({ ...start, attemptCents: 10 })[2]).toBe(1240)
    expect(totals({ ...start, solved: 70 })[2]).toBe(1540)
    // Ten times the price of an attempt, and the model still wins.
    const dear = monthsOf(spec, { ...start, attemptCents: 50 })
    expect(dear.map(({ total }) => total)).toEqual([3600, 1852, 1720])
    expect(cheapestOf(dear, spec.goal)).toBe(2)
  })

  it('make the dear model the cheapest from 62% solved', () => {
    const stops = stopsOf({ min: 0, max: 100, step: 1 })
    const against = (others: (typeof today)[]) =>
      cheapestFrom(
        stops,
        (solved) => [{ ...modelB, solved }, ...others].map(totalOf),
        0,
      )
    expect(against([today, modelA])).toBe(62)
    expect(against([today])).toBe(13)
    expect(answerOf(spec, start)).toBe(62)
    expect(totals({ ...start, solved: 61 })).toEqual([3600, 1852, 1864])
    expect(totals({ ...start, solved: 62 })).toEqual([3600, 1852, 1828])
  })

  it('add up to the total, part by part, wherever the sliders are', () => {
    // 600 × 33% × 2.25 = 445.5, and 445.5 + 400 + 66 = 911.5.
    const half = { solved: 67, attemptCents: 11, personCents: 225, cases: 600 }
    expect(monthsOf(spec, half)[2]).toMatchObject({
      people: 446,
      fixed: 400,
      attempts: 66,
      total: 912,
    })
    const wrong = stopsOf({ min: 0, max: 100, step: 1 }).flatMap((solved) =>
      stopsOf(personCents).flatMap((person) =>
        stopsOf(volume).filter((cases) => {
          const levels = { ...start, solved, personCents: person, cases }
          const month = monthsOf(spec, levels)[2]
          const { people = 0, fixed = 0, attempts = 0 } = month ?? {}
          // In hundredths of a cent, where nothing is rounded.
          const exact = (cases * (100 - solved) * person) / 10_000
          return (
            people !== Math.round(exact) ||
            month?.total !== people + fixed + attempts
          )
        }),
      ),
    )
    expect(wrong).toEqual([])
  })
})

describe('paybackMonth', () => {
  it('rounds up to the month that covers the setup', () => {
    const saved = (option: typeof today) => totalOf(today) - totalOf(option)
    expect(paybackMonth(modelA.setup ?? 0, saved(modelA))).toBe(4)
    expect(paybackMonth(modelB.setup ?? 0, saved(modelB))).toBe(3)
  })

  it('never comes when nothing is saved', () => {
    expect(paybackMonth(6000, 0)).toBeUndefined()
    expect(paybackMonth(6000, -5)).toBeUndefined()
    const [first, , mine] = monthsOf(spec, { ...start, solved: 0 })
    if (!first || !mine) throw new Error('The sample has three options')
    expect(mine.total).toBeGreaterThan(first.total)
    expect(paybackOf(mine, first)).toBeUndefined()
  })
})

describe('stopsOf', () => {
  it('has both ends of the slider', () => {
    const stops = stopsOf(volume)
    expect([stops[0], stops.at(-1)]).toEqual([volume.min, volume.max])
  })
})

describe('cheapestOf', () => {
  it('gives a tie to the other option, as the challenge does', () => {
    // 1,000 questions at 4 dollars: both models cost 2,010 at 61%.
    const tie = { ...start, solved: 61, cases: 1000, personCents: 400 }
    expect(totals(tie)).toEqual([4000, 2010, 2010])
    expect(cheapestOf(monthsOf(spec, tie), spec.goal)).toBe(1)
    expect(answerOf(spec, tie)).toBe(62)
  })
})

describe('the sliders', () => {
  it('take the wrong answer away when they move', () => {
    const wrong = answerShare(start, spec)
    expect(wrong).toMatchObject({ isWrong: true, answered: null })
    expect(moveLevel(wrong, 'solved', start.solved)).toBe(wrong)
    expect(moveLevel(wrong, 'cases', 900)).toMatchObject({
      cases: 900,
      moved: 'cases',
      isWrong: false,
    })
  })

  it('keep a challenge met wherever they go', () => {
    const met = answerShare(moveLevel(start, 'solved', 62), spec)
    expect(met).toMatchObject({ isWrong: false, answered: 62 })
    const later = moveLevel(met, 'cases', volume.min)
    expect(later.answered).toBe(62)
    expect(isAtStart(later, spec)).toBe(false)
    const back = resetLevels(later, spec)
    expect(back).toEqual({ ...start, answered: 62 })
    expect(isAtStart(back, spec)).toBe(true)
  })

  it('move the answer of the challenge', () => {
    // With 200 questions, working as today is the one to beat.
    const few = { ...start, cases: volume.min }
    expect(answerOf(spec, few)).toBe(69)
    expect(answerShare({ ...few, solved: 62 }, spec).answered).toBeNull()
    expect(answerShare({ ...few, solved: 69 }, spec).answered).toBe(69)
  })

  it('can leave the option of the challenge with no place to win', () => {
    const { min } = volume
    const poor = { ...start, cases: min, personCents: 100, attemptCents: 50 }
    expect(answerOf(spec, poor)).toBeUndefined()
    expect(answerShare({ ...poor, solved: 100 }, spec).isWrong).toBe(true)
  })
})

const uses = LAB_USES.flatMap(({ lesson, section = '', spec: lab }) =>
  lab.id === 'value-calculator' ? [{ lesson, section, lab }] : [],
)

describe('the challenge', () => {
  it.each(uses)('is open at first and can be met: $lesson $section', (use) => {
    const opening = startMonth(use.lab)
    expect(answerShare(opening, use.lab).answered).toBeNull()
    const answer = answerOf(use.lab, opening)
    expect(answer).toBeDefined()
    const there = moveLevel(opening, 'solved', answer ?? 0)
    expect(answerShare(there, use.lab).answered).toBe(answer)
    // One point before is not enough, and the place it opens at is not either.
    const before = moveLevel(opening, 'solved', (answer ?? 0) - 1)
    expect(answerShare(before, use.lab).answered).toBeNull()
  })
})

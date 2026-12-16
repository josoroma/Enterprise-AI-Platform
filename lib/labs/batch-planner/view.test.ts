import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { everyPlan } from '@/lib/labs/batch-planner/issues'
import type { Plan, PlannerState } from '@/lib/labs/batch-planner/types'
import { startPlanner } from '@/lib/labs/batch-planner/utils'
import {
  readPlanner,
  viewGoal,
  viewPrice,
  viewTimeline,
  viewVerdict,
} from '@/lib/labs/batch-planner/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('batch-planner', 'batch-processing')

const planned = (caseId: string, plan: Plan): PlannerState => ({
  caseId,
  plans: { [caseId]: plan },
  solved: [],
})
const batch = (interval: number): Plan => ({ way: 'batch', interval })
const direct: Plan = { way: 'direct', interval: 48 }

describe('viewVerdict', () => {
  it.each([
    ['letters', batch(24), 'bad', '8 horas después del plazo'],
    ['letters', batch(4), 'half', '180 lotes al mes'],
    ['letters', batch(12), 'good', 'Con un lote cada 24 h llegaría tarde'],
    ['letters', direct, 'half', 'cuesta la mitad'],
    ['chat', batch(4), 'bad', 'el plazo es de 1 minuto'],
    ['cloudy-water', batch(4), 'bad', 'el plazo es de 20 horas'],
    ['cloudy-water', direct, 'good', 'menos de una hora'],
  ])('says why for %s, %o', (caseId, plan, tone, words) => {
    const verdict = viewVerdict(spec, planned(caseId, plan), 'es')
    expect(verdict.tone).toBe(tone)
    expect(verdict.text).toContain(words)
  })
})

describe('viewTimeline', () => {
  it('adds up the worst case', () => {
    const { sum, due } = viewTimeline(spec, planned('letters', batch(24)), 'en')
    expect(sum).toEqual({
      parts: 'Waits 24 h + batch 24 h =',
      total: 'up to 48 h',
      isLate: true,
    })
    expect(due).toBe('Deadline: 40 hours')
  })

  it('counts the requests past the deadline', () => {
    const say = (plan: Plan) =>
      viewTimeline(spec, planned('letters', plan), 'en').description
    expect(say(batch(24))).toContain('Past the deadline: 2 of 4.')
    expect(say(batch(12))).toContain('Past the deadline: 0 of 4.')
  })
})

describe('viewPrice', () => {
  it('is half in batches, whatever the interval', () => {
    for (const interval of spec.intervals) {
      const { rows } = viewPrice(
        spec,
        planned('letters', batch(interval)),
        'en',
      )
      expect(rows.map(({ share, isCurrent }) => [share, isCurrent])).toEqual([
        [1, false],
        [0.5, true],
      ])
    }
  })
})

it('fills every sentence in both languages', () => {
  for (const locale of LOCALES)
    for (const { id } of spec.cases)
      for (const plan of everyPlan(spec)) {
        const state = planned(id, plan)
        const { description, title, due, sum } = viewTimeline(
          spec,
          state,
          locale,
        )
        const { headline, text } = viewVerdict(spec, state, locale)
        const all = [
          description,
          title,
          due,
          sum.parts,
          sum.total,
          headline,
          text,
          readPlanner(spec, state, locale),
        ].join(' ')
        expect(all).not.toMatch(/[{}]|undefined|NaN/)
      }
})

it('changes the goal for what to notice, once it is reached', () => {
  const start = startPlanner(spec)
  expect(viewGoal(spec, start, 'en').reached).toBe(false)
  const solved = spec.cases.map(({ id }) => id)
  expect(viewGoal(spec, { ...start, solved }, 'en')).toMatchObject({
    reached: true,
    text: spec.finding.en,
  })
})

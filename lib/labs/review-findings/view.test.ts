import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { OFF } from '@/lib/labs/constants'
import { SHAPES, STRIP } from '@/lib/labs/review-findings/constants'
import { everyToday } from '@/lib/labs/review-findings/issues'
import type { ReviewState } from '@/lib/labs/review-findings/types'
import {
  isSolved,
  openStep,
  setCategory,
  setLine,
  setWording,
  startReview,
} from '@/lib/labs/review-findings/utils'
import {
  judgeChoice,
  tellWeek,
  viewGoal,
  viewWeek,
} from '@/lib/labs/review-findings/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('review-findings', 'explicit-criteria')
const start = startReview()
const later = openStep(start, 'later')
const EVERY: ReviewState[] = [
  ...everyToday(spec),
  later,
  ...spec.wordings.map(({ id }) => setWording(spec, later, id)),
]

const without = (...ids: string[]) =>
  ids.reduce((state, id) => setCategory(spec, state, id, false), start)
const judge = (state: ReviewState) => judgeChoice(spec, state, 'en')

describe('viewWeek', () => {
  it('counts what the team reads', () => {
    const values = (state: ReviewState) =>
      viewWeek(spec, state, 'es').tiles.map(({ value }) => value)
    expect(values(start)).toEqual(['48%', '1 de 4', '8 de 25'])
    expect(values(without('comments'))).toEqual(['71%', '4 de 4', '14 de 14'])
    expect(values(setWording(spec, later, 'contradicts'))).toEqual([
      '75%',
      '4 de 4',
      '16 de 16',
    ])
  })

  it('says the noisy category is off until it has a new instruction', () => {
    const loud = (state: ReviewState) =>
      viewWeek(spec, state, 'en').lanes.find(({ id }) => id === spec.noisy)
    expect(loud(later)).toMatchObject({ isOn: false, hasSwitch: false })
    expect(loud(setWording(spec, later, 'sure'))).toMatchObject({ isOn: true })
  })

  it('has room for two marks side by side', () => {
    const room = STRIP.width / 25
    expect(SHAPES.last + 3.3).toBeLessThan(room)
    expect(7.2 + 3.3).toBeLessThan(room)
  })
})

describe('judgeChoice and tellWeek', () => {
  it('have nothing to judge before a choice, and say why after any', () => {
    expect(judge(start)).toBeNull()
    expect(judge(later)).toBeNull()
    for (const state of EVERY)
      for (const locale of LOCALES) {
        const verdict = judgeChoice(spec, state, locale)
        const isStart =
          state.step === 'today'
            ? state.line === OFF && state.off.length === 0
            : state.wording === null
        expect(verdict === null).toBe(isStart)
        expect(verdict?.isRight ?? false).toBe(isSolved(spec, state))
        for (const text of [verdict?.text, tellWeek(spec, state, locale)])
          expect(text ?? '').not.toMatch(/[{}]|undefined| {2}|\.\./)
      }
  })

  it('names what each wrong choice costs', () => {
    expect(judge(setLine(spec, start, 'conservative'))?.text).toBe(
      '“Be conservative” does not say what to report or what to skip. It removes 4 of the 13 false alarms, and it also silences a serious bug: “The last place goes to two students”.',
    )
    expect(judge(without('security'))?.text).toContain(
      'Turning off Security silences serious bugs: “A family can open',
    )
    expect(judge(without('style'))?.text).toContain('is not enough')
    expect(judge(without('comments', 'style'))?.text).toBe(
      'There was no need to turn off Style. Real findings that silences: 3.',
    )
  })

  it('says the day the team stops and what is left behind', () => {
    expect(tellWeek(spec, start, 'es')).toContain('El martes,')
    expect(tellWeek(spec, start, 'es')).toContain('«El último cupo')
    expect(tellWeek(spec, without('comments'), 'en')).toBe(
      'The team reads all 14 findings it gets, until Friday.',
    )
  })
})

describe('viewGoal', () => {
  it('ends when both cases are solved', () => {
    const today = without('comments')
    expect(viewGoal(spec, start, 'en').hint).toBeDefined()
    expect(viewGoal(spec, today, 'en')).toMatchObject({
      reached: false,
      text: 'This case is solved. The other one is left.',
    })
    const both = setWording(spec, openStep(today, 'later'), 'contradicts')
    expect(viewGoal(spec, both, 'en')).toEqual({
      reached: true,
      text: spec.finding.en,
    })
  })
})

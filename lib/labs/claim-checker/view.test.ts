import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { CheckerState } from '@/lib/labs/claim-checker/types'
import {
  chooseClaim,
  choosePassage,
  chooseVerdict,
  editClaim,
  openScores,
  startChecker,
  switchSource,
} from '@/lib/labs/claim-checker/utils'
import { viewChecker } from '@/lib/labs/claim-checker/view'
import { labSample } from '@/lib/testing/lab-sample'

const trip = labSample('claim-checker', 'strengths-and-limits')
const bus = labSample('claim-checker', 'ai-threats-and-grounding')

/** Every state a reader passes on the way to the goal, wrong answers too. */
const walk = (spec: typeof trip): CheckerState[] => {
  const states = [startChecker(spec)]
  const go = (next: (state: CheckerState) => CheckerState) => {
    const last = states.at(-1)
    if (last) states.push(next(last))
  }
  for (const { id, verdict, passage } of spec.claims) {
    go((state) => chooseClaim(state, id))
    go((state) =>
      chooseVerdict(
        spec,
        state,
        verdict === 'supported' ? 'contradicted' : 'supported',
      ),
    )
    for (const note of spec.passages)
      go((state) => choosePassage(spec, state, note.id))
    go((state) => chooseVerdict(spec, state, verdict))
    if (passage) go((state) => choosePassage(spec, state, passage))
  }
  if (!spec.scores) return states
  go((state) => openScores(spec, state))
  for (const { id, verdict, isOffTopic } of spec.claims) {
    go((state) => chooseClaim(state, id))
    if (verdict !== 'supported' || isOffTopic)
      go((state) => editClaim(spec, state, 'remove'))
  }
  go(switchSource)
  return states
}

describe.each([
  ['strengths-and-limits', trip],
  ['ai-threats-and-grounding', bus],
])('viewChecker in %s', (_, spec) => {
  it.each(LOCALES)('has every text complete on the way: %s', (locale) => {
    for (const state of walk(spec))
      expect(
        JSON.stringify(viewChecker(spec, state, null, locale)),
      ).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('starts short of the goal and gets there', () => {
    const goals = walk(spec).map(
      (state) => viewChecker(spec, state, null, 'en').goal.reached,
    )
    expect(goals.at(0)).toBe(false)
    expect(goals.at(-1)).toBe(true)
    // Once met it stays met.
    expect(goals.slice(goals.indexOf(true))).not.toContain(false)
  })
})

describe('viewChecker', () => {
  it('turns the notes into buttons only while a claim waits', () => {
    const start = startChecker(trip)
    const right = choosePassage(
      trip,
      chooseVerdict(trip, start, 'supported'),
      'p1',
    )
    const open = (state: CheckerState) =>
      viewChecker(trip, state, null, 'en').notes.map(({ isOpen }) => isOpen)
    expect(new Set(open(start))).toEqual(new Set([true]))
    expect(new Set(open(right))).toEqual(new Set([false]))
  })

  it('knows the claims before and after the one on screen', () => {
    const stepper = (id: string) => {
      const state = chooseClaim(startChecker(trip), id)
      const { back, forward } = viewChecker(trip, state, null, 'en').stepper
      return [back, forward]
    }
    expect(stepper('c1')).toEqual([null, 'c2'])
    expect(stepper('c3')).toEqual(['c2', 'c4'])
    expect(stepper('c6')).toEqual(['c5', null])
  })

  it('marks only the old note as out of date', () => {
    const { notes } = viewChecker(
      bus,
      switchSource(openScores(bus, startChecker(bus))),
      null,
      'es',
    )
    expect(notes.map(({ tag }) => tag)).toEqual(['Ya no rige', null, null])
  })
})

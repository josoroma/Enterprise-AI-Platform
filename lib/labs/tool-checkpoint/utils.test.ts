import { describe, expect, it } from 'vitest'

import {
  BATCH,
  MAX_COLUMNS,
  MESSAGES,
  PLACES,
} from '@/lib/labs/tool-checkpoint/constants'
import type { Rule } from '@/lib/labs/tool-checkpoint/types'
import {
  countHarm,
  currentRule,
  drawBatch,
  followBatch,
  isRight,
  isSolved,
  listRuns,
  openRule,
  placeFor,
  placeRule,
  sendBatch,
  startCheckpoint,
  stateOf,
  tally,
  writeMessage,
} from '@/lib/labs/tool-checkpoint/utils'
import { labSample } from '@/lib/testing/lab-sample'

const ferries = labSample('tool-checkpoint', 'enforced-steps')
const theater = labSample('tool-checkpoint', 'agent-hooks')
const SPECS = [ferries, theater]
const RULES = SPECS.flatMap(({ rules }) => rules)

const find = (id: string): Rule => {
  const rule = RULES.find((item) => item.id === id)
  if (!rule) throw new Error(`There is no rule ${id}`)
  return rule
}
const identity = find('verified')
const limit = find('limit')
const dates = find('dates')

const GUARDS = [identity, limit]
const RUNS = [0, 1, 2, 3, 4, 5, 6, 7]

describe('drawBatch', () => {
  it('gives the same batch every time, and another one after it', () => {
    expect(drawBatch(identity, 0)).toEqual(drawBatch(identity, 0))
    expect(drawBatch(identity, 1)).not.toEqual(drawBatch(identity, 0))
    expect(drawBatch(identity, 0)).toHaveLength(BATCH)
  })

  it('shares the calls between the three systems', () => {
    const batch = drawBatch(dates, 0)
    expect(
      [0, 1, 2].map(
        (format) => batch.filter((d) => d.format === format).length,
      ),
    ).toEqual([14, 13, 13])
  })

  it('leaves out of the rule the refunds under the limit', () => {
    const concerned = drawBatch(limit, 0).filter((d) => d.isConcerned)
    expect(concerned.length).toBeGreaterThan(0)
    expect(concerned.length).toBeLessThan(BATCH)
    expect(drawBatch(identity, 0).every((d) => d.isConcerned)).toBe(true)
  })
})

describe('followBatch', () => {
  it('gives the numbers the notes for the lessons quote', () => {
    const harm = (rule: Rule) =>
      PLACES.map((place) => countHarm(rule, { place, run: 0 }))
    expect(harm(identity)).toEqual([18, 4, 0, 18])
    expect(harm(limit)).toEqual([9, 2, 0, 9])
    expect(harm(dates)).toEqual([15, 6, 15, 0])
  })

  it.each(GUARDS)('never lets $id past a check before the tool', (rule) => {
    for (const run of RUNS)
      for (const message of MESSAGES)
        expect(
          tally(followBatch(rule, { place: 'before', message }, run)).harm,
        ).toBe(0)
  })

  it.each(GUARDS)('is too late for $id after the tool', (rule) => {
    for (const run of RUNS)
      expect(countHarm(rule, { place: 'after', run })).toBe(
        countHarm(rule, { place: 'none', run }),
      )
  })

  it.each(GUARDS)('blocks the calls $id would have lost', (rule) => {
    const { blocked } = tally(
      followBatch(rule, { place: 'before', message: 'clear' }, 0),
    )
    expect(blocked).toBe(countHarm(rule, { place: 'none', run: 0 }))
  })

  it.each(GUARDS)('needs a message that says what to do, $id', (rule) => {
    const stuck = (message: 'bare' | 'clear') =>
      tally(followBatch(rule, { place: 'before', message }, 0)).stuck
    expect(stuck('bare')).toBeGreaterThan(0)
    expect(stuck('clear')).toBe(0)
  })

  it('has nothing to clean before the tool', () => {
    for (const run of RUNS) {
      const fates = followBatch(
        dates,
        { place: 'before', message: 'bare' },
        run,
      )
      expect(fates).toEqual(
        followBatch(dates, { place: 'none', message: 'bare' }, run),
      )
      expect(countHarm(dates, { place: 'after', run })).toBe(0)
    }
  })

  it('never misreads the date with no doubt in it', () => {
    for (const run of RUNS)
      expect(
        followBatch(dates, { place: 'none', message: 'bare' }, run).filter(
          ({ format, end }) => format === 1 && end === 'harm',
        ),
      ).toEqual([])
  })

  it('counts every conversation once', () => {
    for (const rule of RULES)
      for (const place of PLACES)
        for (const message of MESSAGES) {
          const { done, harm, stuck } = tally(
            followBatch(rule, { place, message }, 0),
          )
          expect(done + harm + stuck).toBe(BATCH)
        }
  })
})

describe('isRight', () => {
  it('asks for one place, and for a message when a call is blocked', () => {
    const right = (rule: Rule) =>
      PLACES.flatMap((place) =>
        MESSAGES.filter((message) => isRight(rule, { place, message })).map(
          (message) => `${place} ${message}`,
        ),
      )
    expect(right(identity)).toEqual(['before clear'])
    expect(right(dates)).toEqual(['after bare', 'after clear'])
  })
})

describe('the state', () => {
  it.each(SPECS)('starts with no rule and can be solved, %#', (spec) => {
    let state = startCheckpoint(spec)
    expect(isSolved(spec, state)).toBe(false)
    for (const rule of spec.rules) {
      expect(isSolved(spec, state)).toBe(false)
      state = placeRule(state, rule, placeFor(rule))
      if (rule.kind === 'guard') {
        expect(stateOf(state, rule).isSolved).toBe(false)
        state = writeMessage(state, rule, 'clear')
      }
      expect(stateOf(state, rule).isSolved).toBe(true)
    }
    expect(isSolved(spec, state)).toBe(true)
  })

  it('stays solved while the reader looks at the other places', () => {
    const solved = placeRule(startCheckpoint(theater), dates, 'after')
    const back = placeRule(solved, dates, 'prompt')
    expect(stateOf(back, dates).isSolved).toBe(true)
    expect(stateOf(back, dates).place).toBe('prompt')
  })

  it('keeps what each rule was doing', () => {
    const state = openRule(
      placeRule(startCheckpoint(theater), limit, 'prompt'),
      'dates',
    )
    expect(currentRule(theater, state)?.id).toBe('dates')
    expect(stateOf(state, dates).place).toBe('none')
    expect(stateOf(state, limit).place).toBe('prompt')
  })

  it('records each place once for each batch', () => {
    let state = startCheckpoint(ferries)
    for (const place of ['prompt', 'none', 'prompt'] as const)
      state = placeRule(state, identity, place)
    state = sendBatch(state, identity)
    expect(stateOf(state, identity).tries).toEqual([
      { place: 'none', run: 0 },
      { place: 'prompt', run: 0 },
      { place: 'prompt', run: 1 },
    ])
  })
})

describe('listRuns', () => {
  it('shows the last batches', () => {
    expect(listRuns(0)).toEqual([0])
    expect(listRuns(2)).toEqual([0, 1, 2])
    expect(listRuns(MAX_COLUMNS + 1)).toEqual([2, 3, 4, 5, 6])
  })
})

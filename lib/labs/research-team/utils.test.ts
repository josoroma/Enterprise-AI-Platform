import { describe, expect, it } from 'vitest'

import { playRight } from '@/lib/labs/research-team/issues'
import type { Plan, TeamState } from '@/lib/labs/research-team/types'
import {
  basePlan,
  blameFor,
  callPlan,
  callTeam,
  checkDivision,
  checkSecond,
  chooseAgent,
  countSearches,
  evenPlan,
  goToStage,
  isAtStart,
  isComplete,
  nextStage,
  roundsOf,
  searchesEach,
  sendRound,
  startTeam,
  touchPart,
  workOf,
} from '@/lib/labs/research-team/utils'
import { labSample } from '@/lib/testing/lab-sample'

const noise = labSample('research-team', 'coordinator-and-subagents')
const solar = labSample('research-team', 'research-team-case')
const all = noise.parts.map(({ id }) => id)

const workIn = (plan: Plan, id: string, isSent = true) =>
  workOf(noise, [{ plan, isSent }]).find((work) => work.id === id)

const atDivision = goToStage(startTeam(noise), 'division')

describe('the searches of a subagent', () => {
  it('are three for each part, up to four parts', () => {
    expect([1, 2, 3, 4].map(searchesEach)).toEqual([3, 3, 3, 3])
  })

  it('run short with more parts, and never run out on this map', () => {
    expect([5, 6, 7, 8, 9].map(searchesEach)).toEqual([2, 2, 1, 1, 1])
  })

  it('are none without parts', () => {
    expect(searchesEach(0)).toBe(0)
    expect(countSearches([{ plan: [[], [], []] }])).toBe(0)
  })

  it('cost two more for every subagent that goes out', () => {
    expect(countSearches([{ plan: [['bars'], [], []] }])).toBe(5)
    expect(countSearches([{ plan: [['bars'], ['bars'], []] }])).toBe(10)
    expect(countSearches([{ plan: evenPlan(noise) }])).toBe(33)
    expect(countSearches([{ plan: evenPlan(solar) }])).toBe(35)
  })
})

describe('an even split', () => {
  it.each([noise, solar])('gives each part to one subagent', (spec) => {
    const plan = evenPlan(spec)
    expect(plan).toHaveLength(spec.first.length)
    expect(plan.flat()).toEqual(spec.parts.map(({ id }) => id))
    expect(checkDivision(spec, plan).isGood).toBe(true)
  })
})

describe('checking a split', () => {
  it('finds the gaps and the repeated part of the first one', () => {
    const check = checkDivision(noise, noise.first)
    expect(check.gaps).toHaveLength(6)
    expect(check.doubles).toEqual([{ part: 'bars', owners: [0, 1] }])
    expect(check.isGood).toBe(false)
  })

  it('does not let one subagent search the whole topic', () => {
    const check = checkDivision(noise, [all, [], []])
    expect(check).toMatchObject({ gaps: [], doubles: [], overloaded: [0] })
    expect(check.isGood).toBe(false)
  })

  it('accepts four parts for one subagent and not five', () => {
    const split = (count: number): Plan => [
      all.slice(0, count),
      all.slice(count, 7),
      all.slice(7),
    ]
    expect(checkDivision(noise, split(4)).isGood).toBe(true)
    expect(checkDivision(noise, split(5)).isGood).toBe(false)
  })

  it('wants the second round to go to the weak parts and nowhere else', () => {
    expect(checkSecond(noise, [['garbage', 'windows'], [], []]).isGood).toBe(
      true,
    )
    expect(checkSecond(noise, [['garbage'], ['windows'], []]).isGood).toBe(true)
    expect(checkSecond(noise, [['garbage'], [], []]).missing).toEqual([
      'windows',
    ])
    expect(
      checkSecond(noise, [['garbage', 'windows', 'bars'], [], []]).needless,
    ).toEqual(['bars'])
    expect(
      checkSecond(noise, [['garbage', 'windows'], ['garbage'], []]).isGood,
    ).toBe(false)
  })
})

describe('what the searches bring', () => {
  it('completes a part with one subagent', () => {
    expect(workIn([['bars'], [], []], 'bars')).toMatchObject({
      found: 3,
      repeated: 0,
    })
  })

  it('repeats the sources when two search the same part', () => {
    expect(workIn([['bars'], ['bars'], []], 'bars')).toMatchObject({
      found: 3,
      repeated: 3,
    })
  })

  it('only plans them until the round goes out', () => {
    expect(workIn([['bars'], ['bars'], []], 'bars', false)).toMatchObject({
      found: 0,
      planned: 3,
      repeated: 0,
      plannedRepeats: 3,
    })
  })

  it('leaves the parts of an overloaded subagent half done', () => {
    expect(workIn([all.slice(0, 5), [], []], 'bars')?.found).toBe(2)
  })

  it('leaves a weak part at one source, which nobody knows beforehand', () => {
    expect(workIn([['garbage'], [], []], 'garbage', false)?.planned).toBe(3)
    expect(workIn([['garbage'], [], []], 'garbage')?.found).toBe(1)
    expect(workIn([[], [], []], 'garbage')?.found).toBe(0)
  })

  it('completes a weak part in the second round', () => {
    const work = workOf(noise, [
      { plan: evenPlan(noise), isSent: true },
      { plan: [['garbage', 'bars'], [], []], isSent: true },
    ])
    expect(work.find(({ id }) => id === 'garbage')).toMatchObject({
      found: 3,
      repeated: 0,
    })
    expect(work.find(({ id }) => id === 'bars')).toMatchObject({
      found: 3,
      repeated: 3,
    })
  })
})

describe('the first stage', () => {
  it('is solved by the split and by nothing else', () => {
    const start = startTeam(noise)
    expect(blameFor(start, 'searches').solved).toEqual([])
    expect(blameFor(start, 'writing').solved).toEqual([])
    expect(blameFor(start, 'division').solved).toEqual(['report'])
  })

  it('doubles the cost and fills no gap when they search again', () => {
    const gapsIn = (state: TeamState) =>
      workOf(noise, roundsOf(noise, state)).filter(({ found }) => found === 0)
    const start = startTeam(noise)
    const again = blameFor(start, 'searches')
    expect(countSearches(roundsOf(noise, start))).toBe(18)
    expect(countSearches(roundsOf(noise, again))).toBe(36)
    expect(gapsIn(again)).toHaveLength(gapsIn(start).length)
  })
})

describe('splitting the topic', () => {
  it('gives a part and takes it back', () => {
    const given = touchPart(atDivision, 'traffic')
    expect(given.division.plan[0]).toEqual(['bars', 'traffic'])
    expect(given.last).toEqual({ part: 'traffic', isGiven: true })
    const taken = touchPart(given, 'traffic')
    expect(taken.division.plan).toEqual(noise.first)
    expect(taken.last?.isGiven).toBe(false)
  })

  it('gives it to the subagent that was chosen', () => {
    const { division } = touchPart(chooseAgent(atDivision, 2), 'sleep')
    expect(division.plan[2]).toEqual(['parties', 'sleep'])
  })

  it('does nothing at the stages that only ask', () => {
    const start = startTeam(noise)
    expect(touchPart(start, 'traffic')).toBe(start)
    expect(sendRound(noise, start)).toBe(start)
  })

  it('is not solved by a bad split, and can be changed after it', () => {
    const sent = sendRound(noise, atDivision)
    expect(sent.division.isSent).toBe(true)
    expect(sent.solved).toEqual([])
    expect(touchPart(sent, 'traffic').division.isSent).toBe(false)
  })

  it('keeps a stage solved when the reader goes on trying', () => {
    const right = playRight(noise)
    const again = touchPart(goToStage(right, 'division'), 'bars')
    expect(sendRound(noise, again).solved).toHaveLength(4)
    expect(callTeam(right, 'all').solved).toHaveLength(4)
  })
})

describe('the second round', () => {
  it('follows the split of the reader, once it covers the topic', () => {
    const plan = [all.slice(5), all.slice(0, 3), all.slice(3, 5)]
    const state = { ...atDivision, division: { plan, isSent: true } }
    expect(basePlan(noise, state)).toBe(plan)
  })

  it('follows an even one for a reader who skipped the second stage', () => {
    expect(basePlan(noise, startTeam(noise))).toEqual(evenPlan(noise))
  })
})

describe('the short question', () => {
  it('sends out one, two or the whole team', () => {
    expect(callPlan(noise, 'one')).toEqual([['rules'], [], []])
    expect(callPlan(noise, 'two')).toEqual([['rules'], ['rules'], []])
    expect(callPlan(noise, 'all')).toEqual(evenPlan(noise))
  })

  it.each([
    ['one', 5, true],
    ['two', 10, false],
    ['all', 33, false],
  ] as const)('with %s costs %i searches', (call, cost, isRight) => {
    const state = callTeam(goToStage(startTeam(noise), 'question'), call)
    expect(countSearches(roundsOf(noise, state))).toBe(cost)
    expect(state.solved.includes('question')).toBe(isRight)
    const work = workOf(noise, roundsOf(noise, state))
    expect(work.find(({ id }) => id === 'rules')?.found).toBe(3)
  })
})

describe('the stages', () => {
  it('come one after another and end', () => {
    const start = startTeam(noise)
    expect(nextStage(start)).toBe('division')
    expect(nextStage(goToStage(start, 'question'))).toBeNull()
  })

  it('know when there is nothing to start over from', () => {
    const start = startTeam(noise)
    expect(isAtStart(noise, start)).toBe(true)
    expect(isAtStart(noise, blameFor(start, 'writing'))).toBe(false)
    expect(isComplete(start)).toBe(false)
  })
})

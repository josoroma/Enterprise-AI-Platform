import { describe, expect, it } from 'vitest'

import { ENDLESS_TURNS } from '@/lib/labs/command-run/constants'
import type { CommandRunSpec } from '@/lib/labs/command-run/schema'
import type { Rules, Run } from '@/lib/labs/command-run/types'
import {
  chooseOption,
  findCap,
  findSolutions,
  openProblem,
  readRules,
  runAll,
  runCommand,
  servesAll,
  startChoices,
  startLab,
} from '@/lib/labs/command-run/utils'
import { OFF } from '@/lib/labs/constants'
import { labSample } from '@/lib/testing/lab-sample'

const map = labSample('command-run', 'claude-code-in-ci')
const fares = labSample('command-run', 'coding-team-case')

const solve = (spec: CommandRunSpec) => findSolutions(spec)[0] ?? {}

const RIGHT: Rules = {
  prints: true,
  cutoff: null,
  output: 'fields',
  knows: true,
  maxTurns: 10,
  maxBudget: null,
}
const RUN: Run = {
  id: 'run',
  name: { es: 'Una', en: 'One' },
  turns: 5,
  turnCost: 0.1,
  fresh: 1,
  known: 2,
}

describe('readRules', () => {
  it('reads nothing from a bare command', () => {
    expect(readRules(map, startChoices(map))).toEqual({
      prints: false,
      cutoff: null,
      output: 'text',
      knows: false,
      maxTurns: null,
      maxBudget: null,
    })
  })

  it('reads the flags, the file and the caps of a whole command', () => {
    expect(readRules(map, solve(map))).toEqual({
      prints: true,
      cutoff: null,
      output: 'fields',
      knows: true,
      maxTurns: 15,
      maxBudget: 1,
    })
  })

  it.each([
    ['ask', 'asked'],
    ['json', 'envelope'],
    ['schema', 'fields'],
  ])('tells what the script gets with %s', (output, expected) => {
    expect(readRules(map, { output }).output).toBe(expected)
  })

  it('does not take events for fields', () => {
    expect(readRules(fares, { output: 'stream' }).output).toBe('envelope')
  })

  it('does not take a sentence for a flag', () => {
    const rules = readRules(map, {
      start: 'ask',
      output: 'ask',
      context: 'ask',
      limits: 'ask',
    })
    expect(rules).toMatchObject({
      prints: false,
      knows: false,
      maxTurns: null,
      maxBudget: null,
    })
  })
})

describe('findCap', () => {
  const cap = (maxTurns: number | null, maxBudget: number | null) =>
    findCap({ maxTurns, maxBudget }, 0.1)

  it('has none without flags', () => {
    expect(cap(null, null)).toBeNull()
  })

  it('takes the one that comes first', () => {
    expect(cap(10, null)).toEqual({ turn: 10, by: 'turns' })
    expect(cap(null, 0.5)).toEqual({ turn: 5, by: 'budget' })
    expect(cap(10, 0.5)).toEqual({ turn: 5, by: 'budget' })
    expect(cap(3, 0.5)).toEqual({ turn: 3, by: 'turns' })
  })

  it('counts the turn that reaches the budget, exact or past it', () => {
    expect(cap(null, 0.3)).toEqual({ turn: 3, by: 'budget' })
    expect(cap(null, 0.31)).toEqual({ turn: 4, by: 'budget' })
  })
})

describe('runCommand', () => {
  it('waits at the start without -p, whatever else the command says', () => {
    expect(runCommand({ ...RIGHT, prints: false }, RUN)).toMatchObject({
      at: 'start',
      how: 'waits',
      isGood: false,
      turns: 0,
    })
    expect(
      runCommand({ ...RIGHT, prints: false, cutoff: 10 }, RUN),
    ).toMatchObject({ at: 'start', how: 'cutoff', isGood: false })
  })

  it('finishes on the very turn of the cap, and not one before', () => {
    expect(runCommand({ ...RIGHT, maxTurns: 5 }, RUN).how).toBe('posts')
    expect(runCommand({ ...RIGHT, maxTurns: 4 }, RUN)).toMatchObject({
      at: 'claude',
      how: 'cut',
      isGood: false,
      turns: 4,
    })
  })

  it('needs a cap to end well when the run has no end', () => {
    const endless = { ...RUN, turns: undefined }
    expect(runCommand({ ...RIGHT, maxTurns: null }, endless)).toMatchObject({
      how: 'endless',
      isGood: false,
      turns: ENDLESS_TURNS,
    })
    expect(runCommand(RIGHT, endless)).toMatchObject({
      at: 'claude',
      how: 'stopped',
      isGood: true,
      turns: 10,
      by: 'turns',
    })
  })

  it('stops at the script unless it gets fields', () => {
    for (const output of ['text', 'asked', 'envelope'] as const)
      expect(runCommand({ ...RIGHT, output }, RUN)).toMatchObject({
        at: 'script',
        how: output,
        isGood: false,
      })
  })

  it('repeats what it was not told about', () => {
    expect(runCommand({ ...RIGHT, knows: false }, RUN)).toMatchObject({
      at: 'pull',
      how: 'repeats',
      isGood: false,
      fresh: 1,
      repeated: 2,
    })
    expect(runCommand(RIGHT, RUN)).toMatchObject({
      how: 'posts',
      isGood: true,
      repeated: 0,
    })
    // With nothing to repeat, it does not matter.
    expect(
      runCommand({ ...RIGHT, knows: false }, { ...RUN, known: 0 }).isGood,
    ).toBe(true)
  })
})

describe('the samples', () => {
  it('ends each run the way its lesson tells it', () => {
    const ends = (spec: CommandRunSpec, choices: Record<string, string>) =>
      runAll(spec, choices).map(({ how, turns }) => `${how} ${turns}`)
    expect(ends(map, startChoices(map))).toEqual([
      'waits 0',
      'waits 0',
      'waits 0',
    ])
    expect(ends(map, { start: 'print' })).toEqual([
      'text 7',
      'text 6',
      'endless 200',
    ])
    expect(ends(map, { start: 'print', output: 'schema' })).toEqual([
      'posts 7',
      'repeats 6',
      'endless 200',
    ])
    expect(ends(map, { ...solve(map), limits: 'low' })).toEqual([
      'cut 3',
      'cut 3',
      'stopped 3',
    ])
    expect(ends(map, solve(map))).toEqual(['posts 7', 'posts 6', 'stopped 15'])
    expect(ends(fares, solve(fares))).toEqual([
      'posts 9',
      'posts 8',
      'stopped 12',
    ])
  })

  it('stops the expensive run by its money, a little past the cap', () => {
    const last = runAll(fares, solve(fares))[2]
    expect(last).toMatchObject({ by: 'budget', isGood: true })
    expect(last?.cost).toBeCloseTo(2.16)
  })
})

describe.each([
  ['claude-code-in-ci', map],
  ['coding-team-case', fares],
])('handling %s', (_, spec) => {
  it('does not open solved', () => {
    const state = startLab(spec)
    expect(state.isMet).toBe(false)
    expect(servesAll(spec, state.choices)).toBe(false)
  })

  it('is met with the last right option, in any order', () => {
    const solution = solve(spec)
    for (const problems of [spec.problems, spec.problems.toReversed()]) {
      let state = startLab(spec)
      for (const { id } of problems) {
        expect(state.isMet).toBe(false)
        state = chooseOption(spec, openProblem(state, id), solution[id] ?? OFF)
      }
      expect(state.isMet).toBe(true)
      expect(state.tries).toBe(spec.problems.length)
    }
  })

  it('moves some run with each problem solved in its order', () => {
    const solution = solve(spec)
    let state = startLab(spec)
    for (const { id } of spec.problems) {
      state = chooseOption(spec, openProblem(state, id), solution[id] ?? OFF)
      expect(runAll(spec, state.choices)).not.toEqual(
        runAll(spec, state.before),
      )
    }
  })

  it('stays met while the reader tries other commands', () => {
    const met = { ...startLab(spec), choices: solve(spec), isMet: true }
    const [problem] = spec.problems
    const other = problem?.options.find(
      ({ id }) => id !== met.choices[problem.id],
    )
    const next = chooseOption(spec, met, other?.id ?? '')
    expect(servesAll(spec, next.choices)).toBe(false)
    expect(next.isMet).toBe(true)
  })

  it('remembers the command before, and runs nothing when a case opens', () => {
    const state = startLab(spec)
    const next = chooseOption(spec, state, 'print')
    expect(next.before).toEqual(state.choices)
    const opened = openProblem(next, 'limits')
    expect(opened).toMatchObject({ problem: 'limits', tries: next.tries })
    expect(opened.before).toEqual(opened.choices)
  })
})

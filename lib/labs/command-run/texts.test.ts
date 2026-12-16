import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { CommandRunSpec } from '@/lib/labs/command-run/schema'
import {
  describeReading,
  viewLanes,
  viewOptions,
  viewVerdict,
} from '@/lib/labs/command-run/texts'
import { findSolutions, startLab } from '@/lib/labs/command-run/utils'
import { OFF } from '@/lib/labs/constants'
import { type Choices, allChoices } from '@/lib/labs/rules'
import { labSample } from '@/lib/testing/lab-sample'

const map = labSample('command-run', 'claude-code-in-ci')
const fares = labSample('command-run', 'coding-team-case')

const captions = (
  spec: CommandRunSpec,
  choices: Choices,
  locale: 'es' | 'en',
) =>
  viewLanes(spec, { choices, before: choices }, locale).map(
    ({ caption }) => caption,
  )
const solve = (spec: CommandRunSpec) => findSolutions(spec)[0] ?? {}

describe('viewLanes', () => {
  it('says how each run ended', () => {
    expect(captions(map, { start: 'print', output: 'schema' }, 'es')).toEqual([
      '3 comentarios nuevos, en su línea.',
      '1 comentario nuevo y 2 repetidos.',
      'Va por 200 vueltas y 10 dólares. No termina.',
    ])
    expect(captions(map, solve(map), 'en')).toEqual([
      '3 new comments, on the right line.',
      '1 new comment. The other 2 were already there.',
      'Stopped by the cap at turn 15.',
    ])
    expect(captions(fares, solve(fares), 'en')[2]).toBe(
      'Stopped at turn 12: it had reached $2.16.',
    )
    expect(captions(map, { ...solve(map), limits: 'low' }, 'es')[0]).toBe(
      'Cortada en la vuelta 3. Necesitaba 7.',
    )
    expect(captions(map, { start: 'timeout' }, 'en')[0]).toBe(
      'Cut off at 10 minutes with nothing done.',
    )
  })

  it('moves from where the last command left each run', () => {
    const lanes = viewLanes(
      map,
      {
        before: { start: 'print' },
        choices: { start: 'print', output: 'schema' },
      },
      'es',
    )
    expect(lanes.map(({ from, to }) => [from, to])).toEqual([
      [2, 3],
      [2, 3],
      [1, 1],
    ])
  })

  it('tells the drawing in words', () => {
    const [lane] = viewLanes(
      map,
      { choices: { start: 'print' }, before: {} },
      'es',
    )
    expect(lane?.way).toBe(
      'Primer push: una ruta nueva. Pasa por: Inicio, Claude (7 vueltas) y Script.',
    )
  })

  it.each([map, fares])('fills every text, in every state', (spec) => {
    const all = allChoices(
      spec.problems.map(({ id, options }) => ({
        id,
        states: [OFF, ...options.map((option) => option.id)],
      })),
    )
    for (const locale of LOCALES)
      for (const choices of all) {
        const state = { ...startLab(spec), choices }
        const text = [
          describeReading(spec, state, locale),
          ...viewLanes(spec, state, locale).flatMap((lane) => [
            lane.caption,
            lane.way,
          ]),
        ].join(' ')
        expect(text).not.toMatch(/[{}]|undefined|NaN|Infinity/)
      }
  })
})

describe('the choice', () => {
  it('is answered with the reason of its option', () => {
    const state = startLab(map)
    expect(viewVerdict(map, state, solve(map), 'es')).toBeNull()
    const right = { ...state, choices: { ...state.choices, start: 'print' } }
    expect(viewVerdict(map, right, solve(map), 'es')).toMatchObject({
      isRight: true,
    })
    const wrong = { ...state, choices: { ...state.choices, start: 'ask' } }
    expect(viewVerdict(map, wrong, solve(map), 'en')).toEqual({
      isRight: false,
      text: map.problems[0]?.options[0]?.why.en,
    })
    expect(
      viewOptions(map, wrong, solve(map), 'en').map(({ isChosen, isRight }) => [
        isChosen,
        isRight,
      ]),
    ).toEqual([
      [true, false],
      [false, true],
      [false, false],
    ])
  })
})

describe('describeReading', () => {
  const read = (choices: Choices) =>
    describeReading(map, { ...startLab(map), choices }, 'en')

  it('says first that nobody is there to answer', () => {
    expect(read({ limits: 'caps' })).toContain('waiting for a person')
    expect(read({ start: 'timeout' })).toContain('were cut off')
  })

  it('names the runs that still fail', () => {
    expect(read({ start: 'print', output: 'schema' })).toBe(
      'With this command, one of the three runs ends well. “Second push, with fixes” fails: 1 new comment and 2 repeated. “A push with a huge map” fails: 200 turns and $10 so far. It does not end.',
    )
    expect(read(solve(map))).toBe(
      'All three runs end well with the same command.',
    )
  })
})

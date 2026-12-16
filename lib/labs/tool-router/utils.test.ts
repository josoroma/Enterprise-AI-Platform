import { describe, expect, it } from 'vitest'

import { labSample } from '@/lib/testing/lab-sample'
import { NO_TOOL } from '@/lib/labs/tool-router/constants'
import type { RouterState } from '@/lib/labs/tool-router/types'
import {
  changeRouter,
  compareRoutes,
  countFate,
  countTrips,
  everyChoice,
  isSolved,
  mayAnswerAlone,
  movesOf,
  pickMessage,
  routesNow,
  ruleNow,
  startChoices,
  startRouter,
  targetsNow,
  toolsNow,
} from '@/lib/labs/tool-router/utils'

const library = labSample('tool-router', 'describing-tools')
const newspaper = labSample('tool-router', 'sharing-out-tools')

const withLibrary = (...on: string[]) => ({
  ...startChoices(library),
  ...Object.fromEntries(on.map((id) => [id, 'on'])),
})

const fates = (choices: Record<string, string>) =>
  routesNow(library, choices).map(({ fate }) => fate)

const ends = (tools: string, choice: string) =>
  routesNow(newspaper, { tools, choice }).map(({ to }) => to)

describe('in the libraries', () => {
  it('opens with one message in its place, thanks to the rule', () => {
    expect(fates(startChoices(library))).toEqual([
      'right',
      'wrong',
      'wrong',
      'wrong',
      'wrong',
      'chance',
    ])
    expect(routesNow(library, startChoices(library))[0]?.byRule).toBe(true)
  })

  it('fixes some messages with one description, and not others', () => {
    expect(fates(withLibrary('rule', 'describe-a')).slice(0, 4)).toEqual([
      'right',
      'right',
      'right',
      'wrong',
    ])
  })

  it('pulls a message away with the rule, even when all else is good', () => {
    const choices = withLibrary('describe-a', 'describe-b', 'rename', 'split')
    const routes = routesNow(library, choices)
    expect(countFate(routes, 'right')).toBe(5)
    expect(routes[2]).toMatchObject({
      to: 'catalog',
      fate: 'wrong',
      byRule: true,
    })
    expect(isSolved(library, { ...choices, rule: 'on' })).toBe(true)
  })

  it('shows what the rule was hiding once it goes', () => {
    expect(fates(withLibrary('rule'))[0]).toBe('chance')
  })

  it('does both jobs of the generic tool once it is split', () => {
    expect(fates(withLibrary('split')).slice(4)).toEqual(['right', 'right'])
  })

  it('needs no new name when both descriptions are good', () => {
    expect(
      isSolved(
        library,
        withLibrary('describe-a', 'describe-b', 'split', 'rule'),
      ),
    ).toBe(true)
  })

  it('gives Claude the names and the descriptions as they are now', () => {
    const [before] = toolsNow(library, startChoices(library))
    const [after] = toolsNow(library, withLibrary('rename', 'describe-a'))
    expect(before?.name).toBe('search_items')
    expect(after?.name).toBe('search_catalog')
    expect(after?.about?.en.length).toBeGreaterThan(
      before?.about?.en.length ?? 0,
    )
  })

  it('trades one tool for two', () => {
    const ids = (choices: Record<string, string>) =>
      toolsNow(library, choices).map(({ id }) => id)
    expect(ids(startChoices(library))).toEqual(['catalog', 'loans', 'desk'])
    expect(ids(withLibrary('split'))).toEqual([
      'catalog',
      'loans',
      'room',
      'hours',
    ])
  })
})

describe('in the newspaper', () => {
  it('has 12 tools, then 3, then one more', () => {
    const count = (tools: string) =>
      toolsNow(newspaper, { tools, choice: 'auto' }).length
    expect(['all', 'role', 'extra'].map(count)).toEqual([12, 3, 4])
  })

  it('does other agents’ work when it has their tools', () => {
    const foreign = toolsNow(newspaper, startChoices(newspaper))
      .filter(({ isForeign }) => isForeign)
      .map(({ id }) => id)
    const routes = routesNow(newspaper, startChoices(newspaper))
    const strayed = routes.filter(({ to }) => foreign.includes(to))
    expect(strayed).toHaveLength(4)
    expect(strayed.every(({ fate }) => fate === 'wrong')).toBe(true)
  })

  it('saves three of four trips with one narrow tool', () => {
    const trips = (tools: string) =>
      countTrips(newspaper, routesNow(newspaper, { tools, choice: 'auto' }))
    expect([trips('role'), trips('extra')]).toEqual([4, 1])
  })

  it('may answer with text only while tool_choice is auto', () => {
    expect(ends('extra', 'auto').at(-1)).toBe(NO_TOOL)
    expect(ends('extra', 'any')).not.toContain(NO_TOOL)
    expect(
      ['auto', 'any', 'forced'].map((choice) =>
        mayAnswerAlone(newspaper, { tools: 'extra', choice }),
      ),
    ).toEqual([true, false, false])
  })

  it('sends everything to a forced tool, whatever else there is', () => {
    for (const tools of ['all', 'role', 'extra'])
      expect(new Set(ends(tools, 'forced'))).toEqual(new Set(['submit']))
  })

  it('writes tool_choice as the API takes it', () => {
    const written = ['auto', 'any', 'forced'].map((choice) => {
      const rule = ruleNow(newspaper, { tools: 'all', choice })
      return 'code' in rule ? JSON.parse(rule.code) : null
    })
    expect(written).toEqual([
      { type: 'auto' },
      { type: 'any' },
      { type: 'tool', name: 'submit_article' },
    ])
  })
})

describe.each([
  ['describing-tools', library],
  ['sharing-out-tools', newspaper],
])('the state in %s', (_, spec) => {
  it('opens unsolved, on a message that goes wrong', () => {
    const state = startRouter(spec)
    expect(state.hasWon).toBe(false)
    expect(routesNow(spec, state.choices)[state.picked]?.fate).toBe('wrong')
    expect(movesOf(spec, state).every((move) => move === 'same')).toBe(true)
  })

  it('never sends a message where there is nothing', () => {
    for (const choices of everyChoice(spec)) {
      const targets = targetsNow(spec, choices)
      for (const { to, also } of routesNow(spec, choices)) {
        expect(targets).toContain(to)
        if (also) expect(targets).toContain(also)
      }
    }
  })

  it('says the opposite when a change is undone', () => {
    const opposite = {
      better: 'worse',
      worse: 'better',
      same: 'same',
      moved: 'moved',
    }
    const all = everyChoice(spec)
    const [first, last] = [all[0] ?? {}, all.at(-1) ?? {}]
    expect(compareRoutes(spec, last, first)).toEqual(
      compareRoutes(spec, first, last).map((move) => opposite[move]),
    )
  })
})

describe('changeRouter', () => {
  const change = (state: RouterState, control: string, value = 'on') =>
    changeRouter(library, state, control, value)

  it('keeps the open message when the change moved it', () => {
    const state = change(pickMessage(startRouter(library), 3), 'describe-b')
    expect(state.picked).toBe(3)
  })

  it('opens the one that got worse when the open one did not move', () => {
    const state = change(startRouter(library), 'rule')
    expect(state.picked).toBe(0)
    expect(movesOf(library, state)[0]).toBe('worse')
  })

  it('opens the one that got better when none got worse', () => {
    expect(change(startRouter(library), 'describe-b').picked).toBe(3)
  })

  it('does nothing when the control is already there', () => {
    const state = startRouter(library)
    expect(change(state, 'rule', 'off')).toBe(state)
  })

  it('keeps a challenge that was met', () => {
    const won = ['describe-a', 'describe-b', 'split', 'rule'].reduce(
      (state, control) => change(state, control),
      startRouter(library),
    )
    expect(won.hasWon).toBe(true)
    expect(change(won, 'split', 'off').hasWon).toBe(true)
  })

  it('forgets the last change when the reader opens a message', () => {
    const state = change(startRouter(library), 'split')
    expect(pickMessage(state, 1)).toMatchObject({ last: null, picked: 1 })
  })
})

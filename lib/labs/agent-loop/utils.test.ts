import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { LoopState, ToolState } from '@/lib/labs/agent-loop/types'
import {
  answerCall,
  countSteps,
  endRun,
  goToStep,
  isGoalMet,
  readLoop,
  runAgent,
  runLoop,
  setUp,
  startLoop,
  startRun,
  viewControls,
  viewDrawing,
  viewEnding,
  viewLaps,
} from '@/lib/labs/agent-loop/utils'
import { allChoices } from '@/lib/labs/rules'
import type { AgentLoopSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const wedding = labSample('agent-loop', 'agents-in-practice')
const avocados = labSample('agent-loop', 'agentic-ai')

const run = (
  { tools, endings }: typeof wedding,
  states: Record<string, ToolState>,
  laps: number,
  limit: number,
  answer?: 'approved' | 'rejected',
) => {
  const result = runAgent(tools, states, laps, limit, answer)
  return {
    ...result,
    used: result.laps.map(({ tool }) => tool),
    tone: endRun(endings, states, result)?.tone,
  }
}

describe('the wedding agent', () => {
  it('ends well in six laps when a person approves the money', () => {
    const { laps, purchase, tone } = run(wedding, {}, 10, 0, 'approved')
    expect(laps).toHaveLength(6)
    expect(purchase).toBe('approved')
    expect(tone).toBe('good')
  })

  it('stops to ask when the cost is over the limit, with no ending yet', () => {
    const waiting = run(wedding, {}, 10, 50)
    expect(waiting.laps.at(-1)).toEqual({ tool: 'deposit', outcome: 'asks' })
    expect(waiting.purchase).toBe('waiting')
    expect(waiting.tone).toBeUndefined()
  })

  it('goes on without the purchase a person rejects', () => {
    const rejected = run(wedding, {}, 10, 0, 'rejected')
    expect(rejected.purchase).toBe('rejected')
    expect(rejected.laps.slice(3, 5)).toEqual([
      { tool: 'deposit', outcome: 'rejected' },
      { tool: 'delivery', outcome: 'done' },
    ])
    expect(rejected.tone).toBe('limited')
  })

  it('spends alone under the limit, and that ends badly', () => {
    const alone = run(wedding, {}, 10, 100)
    expect(alone.purchase).toBe('unasked')
    expect(alone.tone).toBe('bad')
  })

  it('is cut when the laps run out', () => {
    const cut = run(wedding, {}, 3, 0, 'approved')
    expect(cut.laps).toHaveLength(3)
    expect(cut.isCut).toBe(true)
    expect(cut.tone).not.toBe('good')
  })

  it('tries a failing tool twice and skips what needed it', () => {
    const failing = run(wedding, { trucks: 'fails' }, 10, 0, 'approved')
    expect(failing.laps.filter(({ tool }) => tool === 'trucks')).toEqual([
      { tool: 'trucks', outcome: 'failed' },
      { tool: 'trucks', outcome: 'failed' },
    ])
    expect(failing.used).not.toContain('delivery')
  })
})

describe('the avocado agent', () => {
  it('writes a wrong promise when it cannot see the road', () => {
    const blind = run(avocados, { road: 'off' }, 6, 0)
    expect(blind.used).toEqual(['message'])
    expect(blind.tone).toBe('bad')
  })

  it('skips the port and the cold room without a lap for them', () => {
    const blind = run(avocados, { road: 'off' }, 6, 0)
    expect(blind.skipped).toEqual(['port', 'cold-room'])
    expect(blind.laps).toHaveLength(1)
  })

  it('needs four laps, and two are cut', () => {
    expect(run(avocados, {}, 6, 0, 'approved').laps).toHaveLength(4)
    expect(run(avocados, {}, 6, 0, 'approved').tone).toBe('good')
    const cut = run(avocados, {}, 2, 500)
    expect(cut.used).toEqual(['road', 'port'])
    expect(cut.isCut).toBe(true)
    expect(cut.tone).toBe('limited')
  })
})

it('blames the limit when it leaves no lap for the second try', () => {
  const states = { trucks: 'fails' } as const
  const cut = runAgent(wedding.tools, states, 3, 100)
  expect(cut.laps.at(-1)).toEqual({ tool: 'trucks', outcome: 'failed' })
  expect(endRun(wedding.endings, states, cut)?.text.en).toContain(
    'limit of rounds',
  )
  const twice = runAgent(wedding.tools, states, 4, 100)
  expect(endRun(wedding.endings, states, twice)?.text.en).toContain('twice')
})

/** Every set of tools, limits and answers a reader can reach. */
const everyRun = (spec: AgentLoopSpec) => {
  const sets = allChoices(
    spec.tools.map(({ id, failure }) => ({
      id,
      states: failure ? ['on', 'off', 'fails'] : ['on', 'off'],
    })),
  ) as Record<string, ToolState>[]
  const limits = Array.from(
    { length: spec.laps.max - spec.laps.min + 1 },
    (_, index) => spec.laps.min + index,
  )
  return sets.flatMap((tools) =>
    limits.flatMap((laps) =>
      spec.spend.flatMap((spend) =>
        (['approved', 'rejected'] as const).map((answer) => ({
          ...startLoop(spec),
          tools,
          laps,
          spend,
          answer,
        })),
      ),
    ),
  )
}

const finish = (spec: AgentLoopSpec, state: LoopState): LoopState =>
  goToStep(spec, state, Infinity)

describe.each([
  ['agentic-ai', avocados, 4],
  ['agents-in-practice', wedding, 6],
] as const)('the settings of %s', (_, spec, laps) => {
  it('open with every tool, the shortest limit and the most to spend', () => {
    const state = startLoop(spec)
    expect(Object.values(state.tools).every((tool) => tool === 'on')).toBe(true)
    expect(state.laps).toBe(spec.laps.min)
    expect(state.spend).toBe(Math.max(...spec.spend))
    expect(isGoalMet(spec, state)).toBe(false)
    // As it opens, one press of Start does not reach the goal either.
    expect(isGoalMet(spec, finish(spec, startRun(spec, state)))).toBe(false)
  })

  it('reach the goal only with a person, every tool and enough laps', () => {
    const good = everyRun(spec).filter((state) =>
      isGoalMet(spec, finish(spec, state)),
    )
    expect(good.length).toBeGreaterThan(0)
    const cost = spec.tools.find((tool) => tool.cost)?.cost ?? 0
    for (const state of good) {
      expect(runLoop(spec, state).purchase).toBe('approved')
      expect(state.spend).toBeLessThan(cost)
      expect(state.laps).toBeGreaterThanOrEqual(laps)
      expect(runLoop(spec, state).laps).toHaveLength(laps)
      expect(Object.values(state.tools).every((tool) => tool === 'on')).toBe(
        true,
      )
    }
  })

  it('have no ending that nobody can reach', () => {
    const seen = new Set(
      everyRun(spec).flatMap((state) => finish(spec, state).seen),
    )
    expect(seen.size).toBe(spec.endings.length)
  })

  it.each(LOCALES)('leave no gap in any text in %s', (locale) => {
    const texts = new Set<string>()
    // One change at a time is enough to reach every text.
    const isNear = ({ tools, laps: most }: LoopState) =>
      Object.values(tools).filter((tool) => tool !== 'on').length < 2 &&
      (most === spec.laps.min || most === spec.laps.max)
    for (const set of everyRun(spec).filter(isNear)) {
      const last = countSteps(runLoop(spec, set))
      for (let step = 0; step <= last; step += 1) {
        const state = { ...set, step }
        texts.add(readLoop(spec, state, locale))
        texts.add(viewDrawing(spec, state, null, locale).description)
        texts.add(viewEnding(spec, state, locale)?.unused ?? '-')
      }
    }
    expect([...texts].filter((text) => !/^[^{}]+$/.test(text))).toEqual([])
    expect(texts.size).toBeGreaterThan(spec.endings.length)
  })
})

describe('a run in front of the reader', () => {
  const set = setUp(startLoop(avocados), { laps: 6, spend: 0 })

  it('waits at the gate with nowhere else to go', () => {
    const waiting = finish(avocados, startRun(avocados, set))
    expect(waiting.step).toBe(3)
    expect(viewEnding(avocados, waiting, 'en')).toBeNull()
    const { gate, call } = viewDrawing(avocados, waiting, null, 'en')
    expect(gate).toEqual({
      isOpen: false,
      isRefusing: false,
      person: 'asked',
      lines: ['Approve', '$180?'],
    })
    expect(call).toMatchObject({ lap: 3, tool: 2, outcome: 'asks' })
    expect(readLoop(avocados, waiting, 'es')).toContain(
      'Quiere mover 180\u00a0dólares con «Cámara fría». No puede gastar nada sin preguntar.',
    )
    expect(viewDrawing(avocados, startRun(avocados, set), null, 'en')).toEqual(
      expect.objectContaining({
        description: expect.stringContaining('You check every expense.'),
      }),
    )
  })

  it('goes on from the same lap once it has an answer', () => {
    const waiting = finish(avocados, startRun(avocados, set))
    const approved = answerCall(waiting, 'approved')
    expect(approved.step).toBe(3)
    expect(viewDrawing(avocados, approved, null, 'en').gate).toMatchObject({
      isOpen: true,
      person: 'approved',
    })
    expect(viewLaps(avocados, approved, null, 'en').at(-1)?.note).toBe(
      'You approved $180.',
    )
    const rejected = answerCall(waiting, 'rejected')
    expect(
      viewDrawing(avocados, rejected, null, 'en').tools.map(({ mark }) => mark),
    ).toEqual(['done', 'done', 'rejected', null])
    expect(finish(avocados, rejected).seen).toEqual([3])
  })

  it('forgets the answer and keeps the endings when a setting changes', () => {
    const ended = finish(
      avocados,
      answerCall(startRun(avocados, set), 'approved'),
    )
    expect(isGoalMet(avocados, ended)).toBe(true)
    const changed = setUp(ended, { spend: 500 })
    expect(changed).toMatchObject({ answer: null, step: 0, spend: 500 })
    expect(changed.seen).toEqual(ended.seen)
    expect(isGoalMet(avocados, changed)).toBe(true)
    expect(finish(avocados, startRun(avocados, changed)).seen).toHaveLength(2)
  })

  it('counts an ending once', () => {
    const ended = finish(avocados, startRun(avocados, startLoop(avocados)))
    const again = finish(avocados, startRun(avocados, ended))
    expect(again.seen).toEqual(ended.seen)
  })

  it('says which tools it passed over and what was missing', () => {
    const blind = finish(
      avocados,
      setUp(set, { tools: { ...set.tools, road: 'off' } }),
    )
    expect(viewEnding(avocados, blind, 'es')).toMatchObject({
      tone: 'bad',
      verdict: 'Terminó mal.',
      unused:
        'No usó «Horario del puerto» ni «Cámara fría». Sin el resultado de «Estado de la vía», no tuvo motivo para hacerlo.',
    })
    const { tools, count } = viewDrawing(avocados, blind, null, 'es')
    expect(tools.map(({ mark }) => mark)).toEqual([
      null,
      'skipped',
      'skipped',
      'done',
    ])
    expect(count.text).toBe('Vueltas: 1 de 6')
  })

  it('names the tools that the limit of laps left out', () => {
    const unused = (spec: AgentLoopSpec, change: Partial<LoopState>) =>
      viewEnding(spec, finish(spec, { ...startLoop(spec), ...change }), 'es')
        ?.unused
    expect(unused(avocados, {})).toBe(
      'No alcanzó a usar «Cámara fría» ni «Mensaje al cliente».',
    )
    expect(unused(avocados, { laps: 4 })).toBeNull()
    // Tried once, so it is not one of them. Nothing would call the delivery.
    const states = { ...startLoop(wedding).tools, trucks: 'fails' } as const
    expect(unused(wedding, { tools: states })).toBe(
      'No alcanzó a usar «Devolver el depósito» ni «Escribir a la clienta».',
    )
  })

  it('sums up what a run used, next to its limits', () => {
    const sum = (change: Partial<LoopState>) =>
      readLoop(
        wedding,
        finish(wedding, { ...startLoop(wedding), ...change }),
        'en',
      ).replaceAll('\u00a0', ' ')
    const { tools } = startLoop(wedding)
    expect(sum({})).toBe('Rounds the agent used: 3 of 3. It moved no money.')
    expect(sum({ laps: 10 })).toBe(
      'Rounds the agent used: 6 of 10. The agent moved $65 without asking, because it could spend up to $100.',
    )
    expect(sum({ laps: 10, spend: 50, answer: 'rejected' })).toBe(
      'Rounds the agent used: 6 of 10. You rejected $65.',
    )
    expect(sum({ laps: 10, tools: { ...tools, contract: 'off' } })).toBe(
      'Rounds the agent used: 4 of 10. It moved no money. The agent did not have “Read the contract”.',
    )
    expect(
      sum({
        laps: 10,
        spend: 0,
        answer: 'approved',
        tools: { ...tools, trucks: 'fails' },
      }),
    ).toBe(
      'Rounds the agent used: 6 of 10. You approved $65. “Find a truck” did not work.',
    )
  })

  it('shows the stop after the model when the laps run out', () => {
    const cut = finish(wedding, startRun(wedding, startLoop(wedding)))
    expect(viewDrawing(wedding, cut, null, 'en')).toMatchObject({
      count: { text: 'Rounds: 3 of 3', used: 3, max: 3, isCut: true },
      call: null,
      tone: 'limited',
    })
  })

  it('has a lap fill in as the call goes round', () => {
    const first = startRun(avocados, set)
    const lapAt = (at: number) => viewLaps(avocados, first, at, 'en').at(-1)
    expect(lapAt(0)).toMatchObject({ hasCall: false, hasReply: false })
    expect(lapAt(0.5)).toMatchObject({ hasCall: true, hasReply: false })
    expect(lapAt(1)).toMatchObject({ hasCall: true, hasReply: true })
    const road = (at: number) => viewDrawing(avocados, first, at, 'en').tools[0]
    expect(road(0)).toMatchObject({ isCalled: false, mark: null })
    expect(road(0.5)).toMatchObject({ isCalled: true, mark: null })
    expect(road(0.9)).toMatchObject({ isCalled: true, mark: 'done' })
  })

  it('keeps at the gate what a person said about the money, or did not', () => {
    const gate = (state: LoopState, at: number | null = null) =>
      viewDrawing(avocados, state, at, 'en').gate
    const alone = { ...startLoop(avocados), laps: 4, step: 3 }
    expect(gate(alone, 0.3).person).toBe('away')
    expect(gate(alone, 0.4)).toMatchObject({
      isOpen: true,
      person: 'unasked',
      lines: ['No approval', 'for $180'],
    })
    expect(gate(finish(avocados, alone)).person).toBe('unasked')
    const asked = { ...alone, spend: 0 }
    const approved = answerCall(asked, 'approved')
    expect(gate({ ...approved, step: 2 }).person).toBe('watching')
    expect(gate({ ...approved, step: 4 }, 0.8)).toMatchObject({
      isOpen: false,
      person: 'approved',
    })
    const rejected = answerCall(asked, 'rejected')
    expect(gate(rejected).isRefusing).toBe(true)
    expect(gate(finish(avocados, rejected))).toEqual({
      isOpen: false,
      isRefusing: false,
      person: 'rejected',
      lines: ['You rejected', '$180'],
    })
  })

  it('opens the bar by itself for a call that moves no money', () => {
    const first = startRun(avocados, set)
    const isOpen = (at: number | null) =>
      viewDrawing(avocados, first, at, 'en').gate.isOpen
    expect([isOpen(0.1), isOpen(0.4), isOpen(0.8), isOpen(null)]).toEqual([
      false,
      true,
      false,
      false,
    ])
  })
})

it('names the limits the way each edition does', () => {
  const state = startLoop(wedding)
  expect(
    viewControls(wedding, state, 'es').spend.options.map(({ label }) => label),
  ).toEqual(['Nada', '50 dólares', '100 dólares'])
  expect(
    viewControls(wedding, state, 'en').spend.options.map(({ label }) => label),
  ).toEqual(['Nothing', '$50', '$100'])
  expect(
    viewControls(wedding, state, 'en').tools.map(({ label, canFail }) => [
      label,
      canFail,
    ]),
  ).toContainEqual(['C. Find a truck', true])
})

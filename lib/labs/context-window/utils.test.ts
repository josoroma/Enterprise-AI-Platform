import { describe, expect, it } from 'vitest'

import { NOTHING_ON } from '@/lib/labs/context-window/constants'
import { ContextWindowSpecSchema } from '@/lib/labs/context-window/schema'
import type { Choices } from '@/lib/labs/context-window/types'
import {
  apartBlocks,
  choose,
  everyChoice,
  fateAt,
  goToTurn,
  listFacts,
  meetsGoal,
  runRequests,
  startWindow,
  sumTokens,
} from '@/lib/labs/context-window/utils'
import { labSample } from '@/lib/testing/lab-sample'

const store = labSample('context-window', 'long-conversations')
const release = labSample('context-window', 'commands-and-skills')
const insurer = labSample('context-window', 'large-codebases')
const USES = [store, release, insurer]

const on = (choices: Partial<Choices>): Choices => ({
  ...NOTHING_ON,
  ...choices,
})

const totals = (spec: typeof store, choices: Partial<Choices>) =>
  runRequests(spec, on(choices)).map(({ total }) => total)

const events = (spec: typeof store, choices: Partial<Choices>) =>
  runRequests(spec, on(choices)).map(({ event }) => event)

/** What Claude knows of each fact, in order, in one turn counted from 1. */
const fates = (
  spec: typeof store,
  choices: Partial<Choices>,
  turn = spec.turns.length,
) =>
  listFacts(spec).map((fact) =>
    fateAt(spec, on(choices), runRequests(spec, on(choices)), fact, turn - 1),
  )

describe('runRequests', () => {
  it('adds each turn to everything before it', () => {
    const [first, second] = runRequests(store, NOTHING_ON)
    expect(first?.total).toBe(450 + 650 + 480 + 1900)
    expect(second?.total).toBe((first?.total ?? 0) + 620)
    expect(second?.blocks.slice(0, first?.blocks.length)).toEqual(first?.blocks)
  })

  it('rejects what does not fit', () => {
    expect(events(store, {}).slice(0, 4)).toEqual([null, null, 'over', 'over'])
    expect(events(store, { trim: true })).toEqual([
      ...Array<null>(7).fill(null),
      'over',
    ])
  })

  it('lets exactly the capacity through', () => {
    const [first = 0] = totals(store, {})
    const [request] = runRequests({ ...store, capacity: first }, NOTHING_ON)
    expect(request?.event).toBeNull()
    const [over] = runRequests({ ...store, capacity: first - 1 }, NOTHING_ON)
    expect(over?.event).toBe('over')
  })

  it('keeps the last turns whole and folds the others', () => {
    const summary = runRequests(store, on({ history: 'summary' }))
    expect(summary.map(({ folded }) => folded)).toEqual([
      0, 0, 1, 2, 3, 4, 5, 6,
    ])
    expect(summary[7]?.total).toBe(450 + 650 + 400 + 600 + 560)
    const sliding = runRequests(store, on({ history: 'sliding' }))
    expect(sliding[7]?.total).toBe(450 + 650 + 600 + 560)
  })

  it('compacts on its own in Claude Code, and goes on from the summary', () => {
    const requests = runRequests(insurer, NOTHING_ON)
    expect(requests[3]).toMatchObject({
      event: 'auto',
      before: 46_000,
      total: 17_800,
      folded: 3,
    })
    expect(requests[4]?.total).toBe(17_800 + 2200)
  })

  it('compacts where the reader says', () => {
    const requests = runRequests(insurer, on({ apart: true, compact: true }))
    expect(requests.map(({ event }) => event)).toEqual([
      null,
      null,
      null,
      null,
      'compact',
      null,
      null,
    ])
    expect(requests[4]).toMatchObject({ before: 32_000, total: 13_700 })
  })

  it('leaves the reading of the other window out of the conversation', () => {
    expect(totals(release, {})[3]).toBe(38_800)
    expect(totals(release, { apart: true })[3]).toBe(38_800 - 18_500 + 900)
    expect(sumTokens(apartBlocks(release, on({ apart: true })))).toBe(28_100)
    expect(
      sumTokens(apartBlocks(release, on({ apart: true, brief: true }))),
    ).toBe(28_140)
    expect(apartBlocks(release, on({ brief: true }))).toEqual([])
  })

  it('sends the notes only after a compaction, and the case facts always', () => {
    const kept = (spec: typeof store, choices: Partial<Choices>) =>
      runRequests(spec, on(choices)).map(({ blocks }) =>
        sumTokens(blocks.filter(({ kind }) => kind === 'kept')),
      )
    expect(kept(store, { keep: true })).toEqual([
      100, 100, 200, 200, 200, 300, 300, 300,
    ])
    expect(kept(insurer, { apart: true, keep: true, compact: true })).toEqual([
      0, 0, 0, 0, 1600, 1600, 1600,
    ])
  })
})

describe('fateAt', () => {
  it('knows nothing before it is said', () => {
    expect(fates(store, {}, 1)).toEqual([
      'exact',
      'pending',
      'pending',
      'pending',
    ])
  })

  it('gives no answer when the request is rejected', () => {
    expect(fates(store, {}, 3)).toEqual([
      'unsent',
      'unsent',
      'pending',
      'pending',
    ])
  })

  it('is vague in a summary, lost in a sliding window, exact in a block', () => {
    const trim = { trim: true }
    expect(fates(store, { ...trim, history: 'summary' })).toEqual(
      Array(4).fill('vague'),
    )
    expect(fates(store, { ...trim, history: 'sliding' })).toEqual(
      Array(4).fill('lost'),
    )
    expect(fates(store, { ...trim, keep: true, history: 'sliding' })).toEqual([
      'exact',
      'exact',
      'lost',
      'exact',
    ])
  })

  it('tells the other window only what the argument says', () => {
    expect(fates(release, { apart: true }, 3)[0]).toBe('exact')
    expect(fates(release, { apart: true }, 4)[0]).toBe('lost')
    expect(fates(release, { apart: true, brief: true })[0]).toBe('exact')
    // The skill used it in turn 4, so compacting in turn 6 changes nothing.
    expect(fates(release, {})).toEqual(['exact', 'vague', 'vague'])
  })
})

describe('the challenge', () => {
  it.each(USES)('has one answer, and only in the last turn: %#', (spec) => {
    const last = spec.turns.length - 1
    const good = everyChoice(spec).filter((choices) =>
      meetsGoal(spec, choices, last),
    )
    expect(good).toHaveLength(1)
    const [answer] = good
    if (!answer) return
    for (let turn = 0; turn < last; turn += 1)
      expect(meetsGoal(spec, answer, turn)).toBe(false)
  })

  it.each(USES)('is not met at the start, and stays met: %#', (spec) => {
    const last = spec.turns.length - 1
    const answer = everyChoice(spec).find((choices) =>
      meetsGoal(spec, choices, last),
    )
    const start = startWindow()
    expect(start.isMet).toBe(false)
    expect(goToTurn(spec, start, last).isMet).toBe(false)
    if (!answer) throw new Error('No combination works')
    const met = goToTurn(spec, { ...start, choices: answer }, last)
    expect(met.isMet).toBe(true)
    const undone = choose(spec, met, 'history', 'all')
    expect(goToTurn(spec, undone, 0).isMet).toBe(true)
  })
})

describe('the schema', () => {
  const accepts = (spec: unknown) =>
    ContextWindowSpecSchema.safeParse(spec).success

  it('takes every sample', () => {
    for (const spec of USES) expect(accepts(spec)).toBe(true)
  })

  it('rejects what is wrong on sight', () => {
    const [first, ...others] = store.turns
    const without = (key: 'trimmed' | 'lost' | 'vague') =>
      JSON.parse(
        JSON.stringify(store, (name, value: unknown) =>
          name === key ? undefined : value,
        ),
      ) as unknown
    expect(accepts(without('trimmed'))).toBe(false)
    expect(accepts(without('lost'))).toBe(false)
    expect(accepts(without('vague'))).toBe(false)
    expect(accepts({ ...store, turns: [first, first, ...others] })).toBe(false)
    expect(
      accepts({
        ...insurer,
        compact: { ...insurer.compact, turn: 'renewals' },
      }),
    ).toBe(false)
    expect(
      accepts({ ...release, apart: { ...release.apart, turn: 'edit' } }),
    ).toBe(false)
    expect(
      accepts({ ...release, brief: { ...release.brief, fact: 'cause' } }),
    ).toBe(false)
  })
})

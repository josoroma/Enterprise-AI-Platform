import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { OFF } from '@/lib/labs/constants'
import { FRAMES } from '@/lib/labs/prompt-tests/constants'
import {
  drawSheet,
  listColumns,
  pickColumns,
  placeBands,
  threadPath,
} from '@/lib/labs/prompt-tests/drawing'
import type {
  Frame,
  Sheet,
  TestsState,
  ThreadKind,
} from '@/lib/labs/prompt-tests/types'
import {
  changeDraft,
  goToVersion,
  publishDraft,
  runCases,
  startTests,
} from '@/lib/labs/prompt-tests/utils'
import type { Choices } from '@/lib/labs/rules'
import type { PromptTestsSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const chairs = labSample('prompt-tests', 'prompt-techniques')
const hotel = labSample('prompt-tests', 'prompt-versions')
const SIZES = Object.entries(FRAMES) as [string, Frame][]

const edit = (state: TestsState, choices: Choices) =>
  Object.entries(choices).reduce(
    (current, [id, option]) => changeDraft(current, id, option),
    state,
  )

const tryOut = (spec: PromptTestsSpec, state: TestsState, choices: Choices) =>
  runCases(spec, edit(state, choices))

const draw = (
  spec: PromptTestsSpec,
  state: TestsState,
  frame: Frame = FRAMES.wide,
) => drawSheet(spec, listColumns(spec, state, 'en'), frame)

const labels = ({ columns }: Sheet) => columns.map(({ label }) => label)
const kinds = ({ lines }: Sheet, at: number) =>
  lines.map(({ threads }) => threads.at(at)?.kind)

/** A long session: many runs, some published, and one more being written. */
const busy = (spec: PromptTestsSpec): TestsState => {
  const [first] = spec.changes
  const ids = [...(first?.options ?? []).map(({ id }) => id), OFF]
  const [last] = spec.changes.slice(-1)
  const ran = Array.from({ length: 14 }, (_, index) => index).reduce(
    (state, index) => {
      const next = tryOut(spec, state, {
        [first?.id ?? '']: ids[index % ids.length] ?? OFF,
        [last?.id ?? '']: index % 4 < 2 ? (last?.options[0]?.id ?? OFF) : OFF,
      })
      return spec.versions ? publishDraft(next) : next
    },
    startTests(spec),
  )
  return edit(ran, { [last?.id ?? '']: last?.options[0]?.id ?? OFF })
}

describe('listColumns', () => {
  it('numbers the runs of a prompt without versions', () => {
    const one = startTests(chairs)
    expect(labels(draw(chairs, one))).toEqual(['1'])
    const edited = edit(one, { role: 'on' })
    expect(draw(chairs, edited).columns).toMatchObject([
      { label: '1', isNow: false, isWaiting: false, tokens: 38 },
      { label: '2', isNow: true, isWaiting: true, tokens: 52 },
    ])
    // The same column fills in, so its marks turn where they are.
    const ran = runCases(chairs, edited)
    expect(draw(chairs, ran).columns).toMatchObject([
      { id: 1 },
      { id: 2, isNow: true, isWaiting: false, passing: 2 },
    ])
  })

  it('keeps the draft apart from the version it copies', () => {
    const start = draw(hotel, startTests(hotel))
    expect(labels(start)).toEqual(['v1', 'v2', 'v3', 'Draft'])
    expect(start.columns.map(({ passing }) => passing)).toEqual([4, 6, 4, 4])
    expect(start.columns.map(({ isLive }) => isLive)).toEqual([
      false,
      false,
      true,
      false,
    ])
  })

  it('leaves the published run behind and goes on with a copy', () => {
    const ran = tryOut(hotel, startTests(hotel), { length: 'brief' })
    expect(labels(draw(hotel, ran))).toEqual(['v1', 'v2', 'v3', 'Draft'])
    const published = draw(hotel, publishDraft(ran))
    expect(labels(published)).toEqual(['v1', 'v2', 'v3', 'v4', 'Draft'])
    expect(published.columns.at(-1)?.tokens).toBe(79)
    expect(published.columns.at(-2)?.tokens).toBe(79)
  })

  it('names the draft in each language', () => {
    const names = LOCALES.map(
      (locale) => listColumns(hotel, startTests(hotel), locale).at(-1)?.label,
    )
    expect(names.sort()).toEqual(['Borrador', 'Draft'])
  })
})

describe('pickColumns', () => {
  it('keeps the draft, the run before it and the version in use', () => {
    const state = goToVersion(hotel, busy(hotel), 1)
    const all = listColumns(hotel, state, 'en')
    const kept = pickColumns(all, FRAMES.narrow.slots)
    expect(kept).toHaveLength(FRAMES.narrow.slots)
    expect(kept.slice(-2)).toEqual(all.slice(-2))
    expect(kept.some(({ isLive }) => isLive)).toBe(true)
    // What is left keeps its order.
    expect(all.filter((column) => kept.includes(column))).toEqual(kept)
  })

  it('drops runs before versions', () => {
    const tries: Choices[] = [
      { late: OFF },
      { codes: OFF },
      { language: 'spanish' },
    ]
    const state = tries.reduce(
      (current, choices) => tryOut(hotel, current, choices),
      startTests(hotel),
    )
    const all = listColumns(hotel, state, 'en')
    expect(all.map(({ label }) => label)).toEqual([
      'v1',
      'v2',
      'v3',
      '',
      '',
      'Draft',
    ])
    expect(pickColumns(all, 5).map(({ id }) => id)).toEqual([1, 2, 3, 5, 6])
    expect(pickColumns(all, 4).map(({ id }) => id)).toEqual([2, 3, 5, 6])
  })
})

describe('the thread of a case', () => {
  it('is whole, frayed, new or missing', () => {
    const start = startTests(chairs)
    const examples = draw(chairs, tryOut(chairs, start, { examples: 'one' }))
    expect(kinds(examples, -1)).toEqual([
      'whole',
      'whole',
      'fixed',
      'none',
      'none',
    ])
    const free = draw(chairs, tryOut(chairs, start, { steps: 'free' }))
    expect(kinds(free, -1)).toEqual([
      'broken',
      'broken',
      'none',
      'none',
      'none',
    ])
    expect(free.lines.map(({ beads }) => beads.at(-1)?.change)).toEqual([
      'broken',
      'broken',
      null,
      null,
      null,
    ])
  })

  it('waits with the draft', () => {
    const edited = draw(chairs, edit(startTests(chairs), { role: 'on' }))
    expect(new Set(kinds(edited, -1))).toEqual(new Set(['none']))
    expect(edited.lines.map(({ beads }) => beads.at(-1)?.mark)).toEqual(
      Array(5).fill('waiting'),
    )
  })

  it('shows what broke between the versions of the hotel', () => {
    const start = draw(hotel, startTests(hotel))
    expect(start.lines.map(({ threads }) => threads[1]?.kind)).toEqual([
      'broken',
      'whole',
      'broken',
      'whole',
      'whole',
      'whole',
    ])
  })

  it.each(['whole', 'broken', 'fixed', 'none'] as const)(
    'has the same commands at any length, so it can move: %s',
    (kind: ThreadKind) => {
      const shape = (from: number, to: number) =>
        threadPath(kind, from, to, 24).replace(/-?[\d.]+/g, '#')
      expect(shape(10, 30)).toBe(shape(100.5, 157.25))
    },
  )
})

describe.each(SIZES)('the %s drawing', (_, frame) => {
  describe.each([
    ['prompt-techniques', chairs],
    ['prompt-versions', hotel],
  ])('in %s', (__, spec) => {
    it.each([
      ['at the start', startTests(spec)],
      ['after many runs', busy(spec)],
    ])('fits %s', (___, state) => {
      const { columns, lines, stacks } = draw(spec, state, frame)
      expect(columns.length).toBeLessThanOrEqual(frame.slots)
      expect(columns.at(-1)?.x).toBe(frame.width - frame.now / 2)
      for (const [index, { x, radius }] of columns.entries()) {
        expect(x - radius).toBeGreaterThanOrEqual(0)
        expect(x + radius + 4).toBeLessThanOrEqual(frame.width)
        const before = columns[index - 1]
        if (before) expect(x - radius).toBeGreaterThan(before.x + before.radius)
      }
      for (const { threads, beads } of lines) {
        expect(beads).toHaveLength(columns.length)
        expect(threads).toHaveLength(columns.length - 1)
        const heights = threads.flatMap(({ path }) =>
          [...path.matchAll(/ (-?[\d.]+)/g)].map(([, y]) => Number(y)),
        )
        for (const y of heights) {
          expect(y).toBeGreaterThan(0)
          expect(y).toBeLessThan(frame.row)
        }
      }
      for (const { x, width, blocks } of stacks) {
        expect(x + width / 2).toBeLessThanOrEqual(frame.width)
        for (const { y, height } of blocks) {
          expect(y).toBeGreaterThanOrEqual(0)
          expect(y + height).toBeLessThanOrEqual(frame.bar)
        }
      }
    })
  })

  it('draws each prompt as tall as its tokens', () => {
    const state = tryOut(chairs, startTests(chairs), { examples: 'three' })
    const heights = draw(chairs, state, frame).stacks.map(
      ({ blocks }) => frame.bar - Math.min(...blocks.map(({ y }) => y)),
    )
    expect((heights[1] ?? 0) / (heights[0] ?? 1)).toBeCloseTo(103 / 38, 1)
  })

  it('keeps the strands of a frayed thread apart', () => {
    const { slot, radius, thread } = frame
    const gap = slot - 2 * radius.past
    const ends = [
      ...threadPath('broken', 0, gap, 0).matchAll(/L([\d.]+) (-?[\d.]+)/g),
    ].map(([, x, y]) => ({ x: Number(x), y: Number(y) }))
    const heights = ends.map(({ y }) => y).sort((one, other) => one - other)
    expect(heights).toHaveLength(3)
    for (const [index, y] of heights.slice(1).entries())
      expect(y - (heights[index] ?? 0)).toBeGreaterThan(thread + 1)
    for (const { x } of ends) expect(x + thread / 2).toBeLessThan(gap)
  })

  it('keeps the leader dots only while there is room', () => {
    const lead = (state: TestsState) =>
      draw(chairs, state, frame).lines[0]?.leader
    expect(lead(startTests(chairs))).toMatch(/^M2 /)
    expect(lead(busy(chairs))).toBeNull()
  })

  it('puts the bands behind the draft and the version in use', () => {
    const { columns, ...sheet } = draw(hotel, startTests(hotel), frame)
    const { draft, live } = placeBands({ ...sheet })
    const middle = (band: { left: string; width: string }) =>
      ((parseFloat(band.left) + parseFloat(band.width) / 2) * frame.width) / 100
    expect(middle(draft)).toBeCloseTo(columns.at(-1)?.x ?? 0, 0)
    expect(live && middle(live)).toBeCloseTo(columns.at(-2)?.x ?? 0, 0)
    expect(placeBands(draw(chairs, startTests(chairs), frame)).live).toBeNull()
  })
})

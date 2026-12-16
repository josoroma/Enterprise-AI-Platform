import { describe, expect, it } from 'vitest'

import { OFF } from '@/lib/labs/constants'
import { MAX_RUNS, MAX_VERSIONS } from '@/lib/labs/prompt-tests/constants'
import type { TestsState } from '@/lib/labs/prompt-tests/types'
import {
  canPublish,
  changeDraft,
  changeOf,
  countPassing,
  goToVersion,
  isGood,
  isWaiting,
  judge,
  longestPrompt,
  nothingAdded,
  passes,
  promptSize,
  publishDraft,
  publishedRuns,
  runCases,
  startTests,
  toggleCase,
} from '@/lib/labs/prompt-tests/utils'
import { allChoices, type Choices } from '@/lib/labs/rules'
import type { When } from '@/lib/labs/settings'
import { labSample } from '@/lib/testing/lab-sample'

const chairs = labSample('prompt-tests', 'prompt-techniques')
const hotel = labSample('prompt-tests', 'prompt-versions')

type Spec = typeof chairs

const complete = (spec: Spec, choices: Choices): Choices => ({
  ...nothingAdded(spec.changes),
  ...choices,
})

const passing = (spec: Spec, choices: Choices): string[] =>
  spec.cases
    .filter((item) => passes(item, complete(spec, choices)))
    .map(({ id }) => id)

const sizeOf = (spec: Spec, choices: Choices): number =>
  promptSize(spec.base.tokens, spec.changes, choices)

const everyPrompt = ({ changes }: Spec): Choices[] =>
  allChoices(
    changes.map(({ id, options }) => ({
      id,
      states: [OFF, ...options.map((option) => option.id)],
    })),
  )

/** Writes a prompt and runs its cases. */
const tryOut = (spec: Spec, state: TestsState, choices: Choices): TestsState =>
  runCases(
    spec,
    Object.entries(choices).reduce(
      (current, [id, option]) => changeDraft(current, id, option),
      state,
    ),
  )

describe('passes', () => {
  it('takes any of the rules of a case, and every part of that rule', () => {
    const passesWhen: When[] = [
      { examples: ['three'] },
      { steps: ['free'], role: ['on'] },
    ]
    const item = { passesWhen }
    expect(passes(item, { examples: 'three', steps: OFF, role: OFF })).toBe(
      true,
    )
    expect(passes(item, { examples: OFF, steps: 'free', role: 'on' })).toBe(
      true,
    )
    expect(passes(item, { examples: OFF, steps: 'free', role: OFF })).toBe(
      false,
    )
  })
})

describe('the prompt that sorts messages', () => {
  it.each([
    ['nothing more', {}, 2, 38],
    ['one example', { examples: 'one' }, 3, 63],
    ['three examples', { examples: 'three' }, 4, 103],
    ['a role', { role: 'on' }, 2, 52],
    ['examples and steps', { examples: 'three', steps: 'label-last' }, 5, 122],
  ])('with %s', (_, choices, count, tokens) => {
    expect(passing(chairs, choices)).toHaveLength(count)
    expect(sizeOf(chairs, choices)).toBe(tokens)
  })

  it('is right in all five and read in none when the steps come out free', () => {
    const marks = judge(
      chairs,
      complete(chairs, { examples: 'three', steps: 'free' }),
    )
    expect(marks).toEqual(Array(5).fill('unreadable'))
    expect(countPassing(marks)).toBe(0)
  })

  it('still fails what is wrong when nothing can be read', () => {
    expect(judge(chairs, complete(chairs, { steps: 'free' }))).toEqual([
      'unreadable',
      'unreadable',
      'fail',
      'fail',
      'unreadable',
    ])
  })

  it('changes no result with a role, whatever else there is', () => {
    for (const choices of everyPrompt(chairs)) {
      const [off, on] = [OFF, 'on'].map((role) => ({ ...choices, role }))
      if (!off || !on) throw new Error('There is no prompt to compare')
      expect(judge(chairs, on)).toEqual(judge(chairs, off))
      expect(sizeOf(chairs, on) - sizeOf(chairs, off)).toBe(14)
    }
  })

  it('needs three examples and the label last to meet the challenge', () => {
    const good = everyPrompt(chairs).filter((choices) =>
      isGood(chairs, choices),
    )
    expect(good).toEqual([
      { examples: 'three', steps: 'label-last', role: OFF },
      { examples: 'three', steps: 'label-last', role: 'on' },
    ])
  })
})

describe('the versions of the hotel prompt', () => {
  const published = hotel.versions?.published ?? []

  it('passes every case in the second one only', () => {
    expect(
      published.map(({ choices }) => passing(hotel, choices).length),
    ).toEqual([4, 6, 4])
    expect(published.map(({ choices }) => sizeOf(hotel, choices))).toEqual([
      40, 66, 75,
    ])
  })

  it('loses the breakfast and the pets to a limit of twenty words', () => {
    const last = passing(hotel, published.at(-1)?.choices ?? {})
    expect(
      hotel.cases.map(({ id }) => id).filter((id) => !last.includes(id)),
    ).toEqual(['breakfast', 'pets'])
  })

  it('meets the challenge one way: brief, with conditions and 79 tokens', () => {
    const brief = complete(hotel, { late: 'on', codes: 'on', length: 'brief' })
    expect(
      everyPrompt(hotel).filter((choices) => isGood(hotel, choices)),
    ).toEqual([brief])
    expect(sizeOf(hotel, brief)).toBe(79)
  })
})

describe('longestPrompt', () => {
  it('adds the longest option of each change', () => {
    expect(longestPrompt(chairs)).toBe(136)
    expect(longestPrompt(hotel)).toBe(85)
  })
})

describe.each([
  ['prompt-techniques', chairs],
  ['prompt-versions', hotel],
])('the challenge of %s', (_, spec) => {
  it('is not met at the start', () => {
    expect(startTests(spec).met).toBe(false)
  })

  it('can be met, and stays met after that', () => {
    const good = everyPrompt(spec).find((choices) => isGood(spec, choices))
    const ran = tryOut(spec, startTests(spec), good ?? {})
    const met = spec.versions ? goToVersion(spec, publishDraft(ran), 4) : ran
    expect(met.met).toBe(true)
    expect(tryOut(spec, met, nothingAdded(spec.changes)).met).toBe(true)
  })
})

describe('runCases', () => {
  it('does nothing until the draft changes', () => {
    const start = startTests(chairs)
    expect(isWaiting(start)).toBe(false)
    expect(runCases(chairs, start)).toBe(start)
  })

  it('has nothing to run when a change is taken back', () => {
    const edited = changeDraft(startTests(chairs), 'role', 'on')
    expect(isWaiting(edited)).toBe(true)
    expect(isWaiting(changeDraft(edited, 'role', OFF))).toBe(false)
  })

  it('drops the oldest of nine runs', () => {
    const ids = ({ past, latest }: TestsState) =>
      [...past, latest].map(({ id }) => id)
    const flip = (state: TestsState, index: number) =>
      tryOut(chairs, state, { role: index % 2 === 0 ? 'on' : OFF })
    const eight = Array.from({ length: 7 }, (_, index) => index).reduce(
      flip,
      startTests(chairs),
    )
    expect(ids(eight)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
    expect(ids(flip(eight, 7))).toEqual([2, 3, 4, 5, 6, 7, 8, 9])
    expect(ids(flip(eight, 7))).toHaveLength(MAX_RUNS)
  })

  it('never drops a version', () => {
    const many = Array.from({ length: 20 }, (_, index) => index).reduce(
      (state, index) =>
        tryOut(hotel, state, { language: index % 2 === 0 ? 'spanish' : OFF }),
      startTests(hotel),
    )
    expect(publishedRuns(many).map(({ version }) => version)).toEqual([1, 2, 3])
    expect([...many.past, many.latest]).toHaveLength(3 + MAX_RUNS)
  })
})

describe('versions', () => {
  const start = startTests(hotel)
  const brief = { length: 'brief' }

  it('starts with the application and the draft on the last one', () => {
    expect(start.live).toBe(3)
    expect(start.draft).toEqual(
      complete(hotel, hotel.versions?.published.at(-1)?.choices ?? {}),
    )
  })

  it('never change with the draft', () => {
    const later = tryOut(hotel, start, { late: OFF, codes: OFF, length: OFF })
    expect(publishedRuns(later).map(({ choices }) => choices)).toEqual(
      publishedRuns(start).map(({ choices }) => choices),
    )
  })

  it('are not published before the draft runs', () => {
    const edited = changeDraft(start, 'length', 'brief')
    expect(canPublish(edited)).toBe(false)
    expect(publishDraft(edited)).toBe(edited)
    expect(canPublish(runCases(hotel, edited))).toBe(true)
  })

  it('are not published twice', () => {
    expect(canPublish(start)).toBe(false)
    const once = publishDraft(tryOut(hotel, start, brief))
    expect(once.latest.version).toBe(4)
    expect(canPublish(once)).toBe(false)
    // Without the limit of words, the draft is version 2 again.
    expect(canPublish(tryOut(hotel, start, { length: OFF }))).toBe(false)
  })

  it('do not reach the application by being published', () => {
    const published = publishDraft(tryOut(hotel, start, brief))
    expect(published).toMatchObject({ live: 3, met: false })
    expect(goToVersion(hotel, published, 4)).toMatchObject({
      live: 4,
      met: true,
    })
  })

  it('go back without touching the draft', () => {
    const back = goToVersion(hotel, start, 2)
    expect(back).toMatchObject({ live: 2, draft: start.draft, met: false })
    expect(goToVersion(hotel, back, 2)).toBe(back)
  })

  it('stop at the most there is room for', () => {
    const tries: Choices[] = [
      { late: OFF },
      { codes: OFF },
      { length: OFF, late: 'on' },
      { language: 'spanish' },
    ]
    const full = tries.reduce(
      (state, choices) => publishDraft(tryOut(hotel, state, choices)),
      start,
    )
    expect(publishedRuns(full)).toHaveLength(MAX_VERSIONS)
  })
})

describe('toggleCase', () => {
  it('opens one case at a time and closes it again', () => {
    const one = toggleCase(startTests(chairs), 'double')
    expect(one.open).toBe('double')
    expect(toggleCase(one, 'wobbly').open).toBe('wobbly')
    expect(toggleCase(one, 'double').open).toBeNull()
  })
})

describe('changeOf', () => {
  it.each([
    ['fail', 'pass', 'fixed'],
    ['unreadable', 'pass', 'fixed'],
    ['pass', 'fail', 'broken'],
    ['pass', 'unreadable', 'broken'],
    ['fail', 'unreadable', null],
    ['pass', 'pass', null],
    ['pass', 'waiting', null],
    [undefined, 'pass', null],
  ] as const)('from %s to %s', (before, after, change) => {
    expect(changeOf(before, after)).toBe(change)
  })
})

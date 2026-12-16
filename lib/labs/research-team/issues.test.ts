import { describe, expect, it } from 'vitest'

import { playRight, researchTeamIssues } from '@/lib/labs/research-team/issues'
import {
  ResearchTeamSpecSchema,
  type ResearchTeamSpec,
} from '@/lib/labs/research-team/schema'
import { isComplete, startTeam } from '@/lib/labs/research-team/utils'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const noise = labSample('research-team', 'coordinator-and-subagents')

const USES = LAB_USES.flatMap(({ lesson, spec }) =>
  spec.id === 'research-team' ? [{ lesson, spec }] : [],
)

describe.each(USES)('the settings in $lesson', ({ spec }) => {
  it('pass the proof', () => {
    expect(researchTeamIssues(spec)).toEqual([])
  })

  it('start unsolved and can be solved', () => {
    expect(startTeam(spec).solved).toEqual([])
    expect(isComplete(playRight(spec))).toBe(true)
  })
})

describe('the proof', () => {
  const issuesWith = (change: Partial<ResearchTeamSpec>) =>
    researchTeamIssues({ ...noise, ...change })

  it('rejects a name that does not fit the map', () => {
    const name = { es: 'Contaminación acústica', en: 'Noise' }
    const parts = noise.parts.map((part, index) =>
      index === 4 ? { ...part, name } : part,
    )
    expect(issuesWith({ parts })).toEqual([
      'The name of a part fits its place on the map',
    ])
  })

  it('rejects a first division that covers most of the topic', () => {
    const first = [
      ['bars', 'music', 'parties'],
      ['parties', 'traffic'],
      ['sleep'],
    ]
    expect(issuesWith({ first })).toContain(
      'The first division leaves out most of the topic and repeats a part',
    )
  })

  it('rejects a first division that repeats nothing', () => {
    expect(
      issuesWith({ first: [['bars'], ['music'], ['parties']] }),
    ).toHaveLength(1)
  })

  it('rejects a weak part the first division had searched', () => {
    const [weak] = noise.weak
    expect(
      issuesWith({
        weak: weak ? [{ ...weak, part: 'bars' }, ...noise.weak.slice(1)] : [],
      }),
    ).toContain('Nobody had searched the weak parts before')
  })
})

describe('the schema', () => {
  const accepts = (change: Partial<ResearchTeamSpec>) =>
    ResearchTeamSpecSchema.safeParse({ ...noise, ...change }).success

  it('accepts the sample', () => {
    expect(accepts({})).toBe(true)
  })

  it.each<[string, Partial<ResearchTeamSpec>]>([
    [
      'a part that is not on the map',
      { first: [['bars'], ['moon'], ['rules']] },
    ],
    ['a team of two', { first: [['bars'], ['bars', 'music']] }],
    [
      'a part twice in one brief',
      { first: [['bars', 'bars'], ['music'], ['rules']] },
    ],
    ['eight parts', { parts: noise.parts.slice(1) }],
    [
      'the same id twice',
      { parts: [...noise.parts.slice(1), ...noise.parts.slice(1, 2)] },
    ],
    [
      'a short question about a weak part',
      { short: { ...noise.short, part: 'garbage' } },
    ],
  ])('rejects %s', (_, change) => {
    expect(accepts(change)).toBe(false)
  })
})

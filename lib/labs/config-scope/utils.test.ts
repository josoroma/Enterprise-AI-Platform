import { describe, expect, it } from 'vitest'

import type { ConfigScopeSpec } from '@/lib/labs/config-scope/schema'
import { ConfigScopeSpecSchema } from '@/lib/labs/config-scope/schema'
import {
  arrivalOf,
  changeGlob,
  isSolved,
  isWellPlaced,
  moveCard,
  pickCard,
  spotsOf,
  startScope,
  tokensIn,
} from '@/lib/labs/config-scope/utils'
import { labSample } from '@/lib/testing/lab-sample'

const team = labSample('config-scope', 'claude-md-and-permissions')
const servers = labSample('config-scope', 'mcp-servers')
const rules = labSample('config-scope', 'path-rules')

/** What becomes of a card in every session, in their order. */
const arrivals = (
  spec: ConfigScopeSpec,
  cardId: string,
  place: string,
  glob: string | null = null,
) => {
  const card = spec.cards.find(({ id }) => id === cardId)
  return card
    ? spec.sessions.map((session) =>
        arrivalOf(spec, card, { place, glob }, session),
      )
    : []
}

/** The spots that take each card where it has to go. */
const rightSpots = (spec: ConfigScopeSpec) =>
  Object.fromEntries(
    spec.cards.map((card) => [
      card.id,
      spotsOf(spec, card)
        .filter((spot) => isWellPlaced(spec, card, spot))
        .map(({ place, glob }) => [place, glob].filter(Boolean).join(' ')),
    ]),
  )

describe('who gets what is written in each place', () => {
  it('keeps a home folder on its own computer', () => {
    expect(arrivals(team, 'times', 'home')).toEqual([
      'right',
      'missing',
      'missing',
    ])
  })

  it('takes the root of the repository to everyone, needed or not', () => {
    expect(arrivals(team, 'times', 'root')).toEqual(['right', 'right', 'right'])
    expect(arrivals(team, 'short-answers', 'root')).toEqual([
      'right',
      'extra',
      'extra',
    ])
  })

  it('loads the file of a folder only with files of that folder', () => {
    expect(arrivals(team, 'coordinates', 'map')).toEqual([
      'none',
      'right',
      'right',
    ])
    expect(arrivals(rules, 'tests', 'api')).toEqual([
      'extra',
      'right',
      'missing',
      'none',
    ])
  })

  it('loads a rule always, or with the files its pattern matches', () => {
    expect(arrivals(rules, 'tests', 'rules')).toEqual(
      arrivals(rules, 'tests', 'root'),
    )
    expect(arrivals(rules, 'tests', 'rules', '**/*.test.ts')).toEqual([
      'none',
      'right',
      'right',
      'none',
    ])
    expect(arrivals(rules, 'tests', 'rules', 'tests/**/*')).toEqual([
      'none',
      'missing',
      'missing',
      'none',
    ])
  })

  it('follows a person to another project, unlike the repository', () => {
    expect(arrivals(servers, 'x-ray', 'user')).toEqual([
      'right',
      'none',
      'right',
    ])
    expect(arrivals(servers, 'x-ray', 'project')).toEqual([
      'right',
      'extra',
      'missing',
    ])
  })

  it('leaks a secret written in a shared file, and only there', () => {
    expect(arrivals(servers, 'token', 'project')).toEqual([
      'leaked',
      'leaked',
      'none',
    ])
    expect(arrivals(servers, 'token', 'user')).toEqual([
      'right',
      'missing',
      'extra',
    ])
    expect(arrivals(servers, 'token', 'variable')).toEqual([
      'right',
      'right',
      'none',
    ])
  })

  it('finds no server in an environment variable', () => {
    expect(arrivals(servers, 'tickets', 'variable')).toEqual([
      'missing',
      'missing',
      'none',
    ])
  })
})

describe('the right places of each lesson', () => {
  it('sends the team’s cards to the repository and the personal one home', () => {
    expect(rightSpots(team)).toEqual({
      times: ['root', 'rules'],
      'short-answers': ['home'],
      coordinates: ['map'],
    })
  })

  it('has one place for each server and for the token', () => {
    expect(rightSpots(servers)).toEqual({
      tickets: ['project'],
      clinic: ['project'],
      'x-ray': ['user'],
      token: ['variable'],
    })
  })

  it('needs a pattern for the tests, and either way for Terraform', () => {
    expect(rightSpots(rules)).toEqual({
      tests: ['rules **/*.test.ts'],
      terraform: ['rules terraform/**/*', 'terraform'],
      general: ['root', 'rules'],
    })
  })
})

describe('a reader’s moves', () => {
  it('moves the chosen card, and leaves the paths of a rule behind', () => {
    let state = moveCard(rules, startScope(rules), 'rules')
    expect(state.spots.tests).toEqual({ place: 'rules', glob: null })
    state = changeGlob(rules, state, 'api/**/*')
    expect(state.spots.tests).toEqual({ place: 'rules', glob: 'api/**/*' })
    state = moveCard(rules, moveCard(rules, state, 'api'), 'rules')
    expect(state.spots.tests).toEqual({ place: 'rules', glob: null })
    expect(state.moves).toBe(4)
    expect(state.spots.terraform).toEqual({ place: 'root', glob: null })
  })

  it('counts no move where the card already is, but answers', () => {
    const state = moveCard(team, startScope(team), 'home')
    expect(state).toMatchObject({ moves: 0, moved: null, did: 'pick' })
    const same = changeGlob(team, state, null)
    expect(same).toBe(state)
  })

  it('stays solved after a card is moved away', () => {
    let state = moveCard(team, startScope(team), 'root')
    expect(state.met).toBe(false)
    state = moveCard(team, pickCard(state, 'coordinates'), 'map')
    expect(state.met).toBe(true)
    state = moveCard(team, state, 'home')
    expect(isSolved(team, state)).toBe(false)
    expect(state.met).toBe(true)
  })

  it('weighs what each session loads', () => {
    const weigh = (state: ReturnType<typeof startScope>) =>
      rules.sessions.map((session) => tokensIn(rules, state, session))
    let state = startScope(rules)
    expect(weigh(state)).toEqual([1250, 1250, 1250, 1250])
    // A rule of its own saves nothing until it has `paths`.
    state = moveCard(rules, state, 'rules')
    expect(weigh(state)).toEqual([1250, 1250, 1250, 1250])
    state = changeGlob(rules, state, '**/*.test.ts')
    state = moveCard(rules, pickCard(state, 'terraform'), 'terraform')
    expect(state.met).toBe(true)
    expect(weigh(state)).toEqual([90, 730, 730, 610])
  })
})

describe('the settings', () => {
  const messages = (spec: unknown) => {
    const { error } = ConfigScopeSpecSchema.safeParse(spec)
    return error?.issues.map(({ message }) => message) ?? []
  }

  it('rejects what is wrong on sight', () => {
    const [card, ...cards] = team.cards
    if (!card) throw new Error('No cards')
    const withCard = (change: object) =>
      messages({ ...team, cards: [{ ...card, ...change }, ...cards] })
    expect(withCard({})).toEqual([])
    expect(withCard({ needs: ['nobody'] })).toEqual([
      'A card is needed in sessions that exist',
    ])
    expect(withCard({ start: 'nowhere' })).toEqual([
      'A card starts in a place that exists',
    ])
    expect(withCard({ why: {} })).toEqual([
      'A card says why about every place, and about no other',
    ])
    expect(withCard({ tokens: 10 })).toEqual([
      'All the cards say their tokens, or none does',
    ])
    expect(withCard({ id: cards[0]?.id })).toEqual([
      'Places, sessions and cards have their own ids',
    ])
    expect(
      withCard({
        patterns: [{ glob: '**/*.ts', why: card.text }],
        file: undefined,
      }),
    ).toEqual(['With patterns, every card has the name of its rule file'])
    expect(messages({ ...team, owner: undefined })).toEqual([
      'A home folder belongs to somebody',
    ])
  })
})

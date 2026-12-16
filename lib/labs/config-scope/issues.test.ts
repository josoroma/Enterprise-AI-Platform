import { describe, expect, it } from 'vitest'

import { configScopeIssues } from '@/lib/labs/config-scope/issues'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const team = labSample('config-scope', 'claude-md-and-permissions')
const rules = labSample('config-scope', 'path-rules')

describe('configScopeIssues', () => {
  it('finds nothing in the lessons', () => {
    const uses = LAB_USES.flatMap(({ spec }) =>
      spec.id === 'config-scope' ? [configScopeIssues(spec)] : [],
    )
    expect(uses.length).toBeGreaterThanOrEqual(3)
    expect(uses.flat()).toEqual([])
  })

  it('reports a lab that opens solved', () => {
    const starts = {
      times: 'root',
      'short-answers': 'home',
      coordinates: 'map',
    }
    const cards = team.cards.map((card) => ({
      ...card,
      start: starts[card.id as keyof typeof starts],
    }))
    expect(configScopeIssues({ ...team, cards })).toEqual([
      'The lab opens with a card out of place',
    ])
  })

  it('reports a card no place fits', () => {
    const cards = team.cards.map((card) => ({ ...card, needs: ['ismael'] }))
    expect(configScopeIssues({ ...team, cards })).toEqual([
      'Every card has a place that takes it to the sessions that need it, and to no other',
    ])
  })

  it('reports a card that fits everywhere', () => {
    const places = team.places.filter(
      ({ id }) => id === 'root' || id === 'rules',
    )
    const cards = team.cards.slice(0, 1).map((card) => ({
      ...card,
      start: 'root',
    }))
    expect(configScopeIssues({ ...team, places, cards })).toEqual([
      'The lab opens with a card out of place',
      'Every card has a place that is wrong',
    ])
  })

  it('reports a pattern that matches every file', () => {
    const cards = rules.cards.map((card) => ({
      ...card,
      patterns: [...(card.patterns ?? []), { glob: '**/*', why: card.text }],
    }))
    expect(configScopeIssues({ ...rules, cards })).toEqual([
      'A pattern changes which sessions get the card',
    ])
  })
})

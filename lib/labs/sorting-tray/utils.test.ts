import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { OUTSIDE, SORTING_TRAY_TEXT } from '@/lib/labs/sorting-tray/constants'
import type { TrayState } from '@/lib/labs/sorting-tray/types'
import {
  describeTray,
  isSorted,
  judge,
  leaveCard,
  openCard,
  placeCard,
  placesOf,
  rareBack,
  readTray,
  ringsAround,
  startTray,
  viewCards,
  viewHand,
  viewZones,
  whyNot,
} from '@/lib/labs/sorting-tray/utils'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const TRAYS = LAB_USES.flatMap(({ lesson, spec }) =>
  spec.id === 'sorting-tray' ? [{ lesson, spec }] : [],
)
const rings = labSample('sorting-tray', 'what-is-ai')
const stages = labSample('sorting-tray', 'ml-lifecycle')
const columns = labSample('sorting-tray', 'compliance-on-aws')

type Spec = typeof rings

const cardOf = (spec: Spec, id: string) => {
  const card = spec.cards.find((item) => item.id === id)
  if (!card) throw new Error(`There is no card ${id}`)
  return card
}

/** The tray with one card in hand, after the rest of the line was left. */
const holding = (spec: Spec, id: string): TrayState => {
  const start = startTray(spec)
  const rest = start.waiting.filter((card) => card !== id)
  return { ...start, waiting: [id, ...rest] }
}

const sortAll = (spec: Spec): TrayState =>
  startTray(spec).waiting.reduce(
    (state, id) => placeCard(spec, state, cardOf(spec, id).group),
    startTray(spec),
  )

it('has the seven uses of the course', () => {
  expect(TRAYS.map(({ lesson }) => lesson).sort()).toEqual([
    'compliance-on-aws',
    'legal-risks-and-model-choice',
    'ml-lifecycle',
    'rag-and-vector-stores',
    'securing-ai-systems',
    'touring-the-console',
    'what-is-ai',
  ])
})

describe.each(TRAYS)('the tray of $lesson', ({ spec }) => {
  it('starts with cards to place, in the order of the settings', () => {
    const { waiting, placed } = startTray(spec)
    expect(isSorted(startTray(spec))).toBe(false)
    expect(placed).toEqual(spec.example ? [spec.example] : [])
    expect(waiting).toEqual(
      spec.cards.map(({ id }) => id).filter((id) => id !== spec.example),
    )
  })

  it('is sorted once each card goes to its group', () => {
    const end = sortAll(spec)
    expect(isSorted(end)).toBe(true)
    expect([...end.placed].sort()).toEqual(
      spec.cards.map(({ id }) => id).sort(),
    )
    for (const locale of LOCALES) {
      expect(viewHand(spec, end, locale)).toBeNull()
    }
  })

  it('keeps a card in hand wherever it does not belong', () => {
    for (const card of spec.cards.filter(({ id }) => id !== spec.example))
      for (const { id } of placesOf(spec)) {
        const before = holding(spec, card.id)
        const after = placeCard(spec, before, id)
        const belongs = id === card.group
        expect(after.placed.includes(card.id)).toBe(belongs)
        expect(after.waiting.includes(card.id)).toBe(!belongs)
      }
  })

  it.each(LOCALES)('explains each near miss in its own words, %s', (locale) => {
    for (const card of spec.cards.filter(({ id }) => id !== spec.example))
      for (const { group, why } of card.nearMisses ?? []) {
        const after = placeCard(spec, holding(spec, card.id), group)
        const { body } = readTray(spec, after, locale)
        expect(body).toBe(`${why[locale]} ${SORTING_TRAY_TEXT.inHand[locale]}`)
      }
  })

  it.each(LOCALES)('leaves no slot without a value, %s', (locale) => {
    const start = startTray(spec)
    const states = [start, leaveCard(start), sortAll(spec)].concat(
      spec.cards.map(({ id }) => openCard(sortAll(spec), id)),
      placesOf(spec).map(({ id }) => placeCard(spec, start, id)),
    )
    for (const state of states)
      expect(
        JSON.stringify([
          readTray(spec, state, locale),
          viewHand(spec, state, locale),
          viewZones(spec, state, locale),
          viewCards(spec, state, locale),
          describeTray(spec, state, locale),
        ]),
      ).not.toMatch(/undefined|NaN|\{\w+\}/)
  })
})

it('explains a near miss for half of the cards or more, outside rings', () => {
  for (const { lesson, spec } of TRAYS)
    if (spec.layout !== 'rings') {
      const explained = spec.cards.filter(({ nearMisses }) => nearMisses)
      expect(explained.length * 2, lesson).toBeGreaterThanOrEqual(
        spec.cards.length,
      )
    }
})

describe('cards in rings', () => {
  const put = (id: string, place: string) =>
    placeCard(rings, holding(rings, id), place)

  it('belong to the smallest ring, and are also in those around it', () => {
    const poster = cardOf(rings, 'poster')
    expect(judge(rings, poster, 'generative')).toBe('right')
    for (const ring of ['ai', 'ml', 'deep-learning'])
      expect(judge(rings, poster, ring)).toBe('deeper')
    expect(judge(rings, poster, OUTSIDE)).toBe('wrong')
    expect(ringsAround(rings, 'generative').map(({ id }) => id)).toEqual([
      'ai',
      'ml',
      'deep-learning',
    ])
    expect(ringsAround(rings, OUTSIDE)).toEqual([])
  })

  it.each(LOCALES)('get their own sentence in a wider ring, %s', (locale) => {
    const { body, mark } = readTray(rings, put('x-ray', 'ai'), locale)
    expect(body).toBe(SORTING_TRAY_TEXT.deeper[locale])
    // A cross would say that a deep learning program is not AI.
    expect(mark).toBe('deeper')
    expect(viewZones(rings, put('x-ray', 'ai'), locale)['ai']?.tone).toBe(
      'deeper',
    )
  })

  it('stay out of every ring inside one they do not belong to', () => {
    const rules = cardOf(rings, 'triage-rules')
    const why = whyNot(rings, rules, 'ml', 'en')
    expect(why).toContain('Nobody gave it examples')
    expect(whyNot(rings, rules, 'deep-learning', 'en')).toBe(why)
    expect(whyNot(rings, rules, 'generative', 'en')).toBe(why)
  })

  it('have a reason of their own outside, or the one for rings', () => {
    const rules = cardOf(rings, 'triage-rules')
    const own = rules.nearMisses?.find(({ group }) => group === OUTSIDE)
    expect(own).toBeDefined()
    expect(whyNot(rings, rules, OUTSIDE, 'en')).toBe(own?.why.en)

    // What keeps a card out of an inner ring does not explain the outside.
    const nearMisses = rules.nearMisses?.filter((miss) => miss !== own)
    const unexplained = { ...rules, nearMisses }
    expect(whyNot(rings, unexplained, OUTSIDE, 'en')).toBeNull()
    const spec: Spec = { ...rings, cards: [unexplained] }
    const after = placeCard(spec, startTray(spec), OUTSIDE)
    for (const locale of LOCALES)
      expect(readTray(spec, after, locale)).toMatchObject({
        mark: 'wrong',
        body: SORTING_TRAY_TEXT.notHereInRings[locale],
      })
  })

  it('light every ring they are in, and the reading names them', () => {
    const after = put('x-ray', 'deep-learning')
    const tones = Object.entries(viewZones(rings, after, 'en')).map(
      ([id, { tone }]) => [id, tone],
    )
    expect(tones).toEqual([
      [OUTSIDE, 'idle'],
      ['ai', 'right'],
      ['ml', 'right'],
      ['deep-learning', 'right'],
      ['generative', 'idle'],
    ])
    expect(readTray(rings, after, 'es').more).toBe(
      'La tarjeta también está en cada círculo que la rodea: IA, Machine learning.',
    )
  })

  it('open with the summary in its place and the reason for it', () => {
    const start = startTray(rings)
    expect(start.placed).toEqual(['summary'])
    expect(viewCards(rings, start, 'es')['summary']?.tone).toBe('open')
    expect(readTray(rings, start, 'es').body).toBe(
      `La tarjeta 7 ya está en su lugar, como ejemplo. ${cardOf(rings, 'summary').reason.es} Le quedan 7.`,
    )
  })
})

describe('what the lab says', () => {
  it('counts the cards at the start', () => {
    expect(readTray(stages, startTray(stages), 'es').body).toBe(
      'Tiene 8 tarjetas. Lea la primera y elija su lugar.',
    )
  })

  it('names the place, the reason and the back of a card it takes', () => {
    const after = placeCard(stages, startTray(stages), 'prepare')
    const card = stages.cards[0]
    expect(readTray(stages, after, 'en')).toEqual({
      mark: 'right',
      lead: `Card 1: ${stages.groups[0]?.label.en}.`,
      body: card?.reason.en,
      more: 'An AWS service that helps: AWS Glue.',
    })
  })

  it('has a sentence for a miss nobody explained', () => {
    const card = columns.cards.find(({ nearMisses }) => !nearMisses)
    if (!card) throw new Error('Every card has a near miss')
    const other = columns.groups.find(({ id }) => id !== card.group)
    const after = placeCard(columns, holding(columns, card.id), other?.id ?? '')
    expect(readTray(columns, after, 'en')).toMatchObject({
      mark: 'wrong',
      body: SORTING_TRAY_TEXT.notHere.en,
    })
  })

  it('reads a placed card again', () => {
    const { body, lead } = readTray(
      columns,
      openCard(sortAll(columns), 'changed'),
      'es',
    )
    const card = cardOf(columns, 'changed')
    expect(lead).toBe('Tarjeta 3: AWS CloudTrail.')
    expect(body).toBe(`${card.text.es} ${card.reason.es}`)
  })

  it('says how many cards each place has', () => {
    const after = placeCard(stages, startTray(stages), 'prepare')
    const [first, second] = stages.groups.map(({ label }) => label.en)
    expect(describeTray(stages, after, 'en')).toContain(
      `Cards in each place. ${first}: 1. ${second}: 0.`,
    )
    expect(viewZones(stages, after, 'en')['prepare']?.name).toBe(
      `${first}. Stage 1 of 4. Cards: 1`,
    )
    const zones = viewZones(rings, startTray(rings), 'es')
    expect(zones['ml']?.name).toBe(
      'Machine learning. Aprende de ejemplos. Dentro de IA. Tarjetas: 1',
    )
    expect(zones[OUTSIDE]?.name).toBe(
      'Programa común. Fuera de los círculos. Tarjetas: 0',
    )
  })

  it('counts a card in every ring it is in', () => {
    const zones = viewZones(rings, sortAll(rings), 'en')
    const counts = Object.values(zones).map(({ name }) => name.split(': ')[1])
    expect(counts).toEqual(['1', '7', '6', '4', '2'])
  })

  it('proves AWS’s part with two cards and the reader’s with eight', () => {
    const names = Object.values(viewCards(columns, sortAll(columns), 'es'))
    const parts = names.map(({ name }) => name)
    expect(
      parts.filter((name) => name.includes('La parte de AWS')),
    ).toHaveLength(2)
    expect(
      parts.filter((name) => name.includes('La parte de usted')),
    ).toHaveLength(8)
  })
})

describe('the less common back', () => {
  const withBacks = (...backs: string[]): Spec => ({
    ...columns,
    cards: columns.cards.slice(0, backs.length).map((card, index) => ({
      ...card,
      back: { es: backs[index] ?? '', en: backs[index] ?? '' },
    })),
  })

  it('is found when there are two, whichever comes first', () => {
    expect(rareBack(columns)).toBe('La parte de AWS')
    expect(rareBack(withBacks('a', 'b', 'b'))).toBe('a')
    expect(rareBack(withBacks('a', 'a', 'b'))).toBe('b')
  })

  it('does not exist with a tie, with one, with three or with none', () => {
    expect(rareBack(withBacks('a', 'b'))).toBeNull()
    expect(rareBack(withBacks('a', 'a'))).toBeNull()
    expect(rareBack(withBacks('a', 'b', 'c'))).toBeNull()
    expect(rareBack(rings)).toBeNull()
  })
})

describe('the line of cards', () => {
  it('sends the card in hand to the end', () => {
    const start = startTray(stages)
    const after = leaveCard(start)
    expect(after.waiting).toEqual([...start.waiting.slice(1), start.waiting[0]])
    expect(viewHand(stages, after, 'en')?.count).toBe('Card 2 of 8')
  })

  it('has nothing to leave with one card or none', () => {
    const start = startTray(stages)
    const one = { ...start, waiting: start.waiting.slice(0, 1) }
    expect(viewHand(stages, one, 'en')?.isLast).toBe(true)
    expect(leaveCard(one)).toBe(one)
    const none = sortAll(stages)
    expect(leaveCard(none)).toBe(none)
    expect(placeCard(stages, none, 'train')).toBe(none)
  })
})

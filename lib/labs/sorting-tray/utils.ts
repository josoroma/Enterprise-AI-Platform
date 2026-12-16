import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { SortingTraySpec } from '@/lib/labs/schema'
import { OUTSIDE, SORTING_TRAY_TEXT } from '@/lib/labs/sorting-tray/constants'
import type {
  Card,
  CardView,
  HandView,
  Place,
  TrayReading,
  TrayState,
  Verdict,
  ZoneTone,
  ZoneView,
} from '@/lib/labs/sorting-tray/types'

/** Where a card can go, from the widest place to the smallest one. */
export const placesOf = ({ outside, groups }: SortingTraySpec): Place[] => [
  ...(outside ? [{ id: OUTSIDE, label: outside }] : []),
  ...groups,
]

/**
 * When the backs say one of two things, the one fewer cards say. Those cards
 * look different, so the tray shows how the two divide it.
 */
export const rareBack = ({ cards }: SortingTraySpec): string | null => {
  const backs = cards.flatMap(({ back }) => (back ? [back.es] : []))
  const [one, other, ...rest] = new Set(backs)
  if (one === undefined || other === undefined || rest.length > 0) return null
  const ones = backs.filter((back) => back === one).length
  if (ones * 2 === backs.length) return null
  return ones * 2 < backs.length ? one : other
}

/** In rings, how far in a place is. The outside is 0. */
const depthOf = ({ groups }: SortingTraySpec, place: string): number =>
  groups.findIndex(({ id }) => id === place) + 1

export const startTray = ({ cards, example }: SortingTraySpec): TrayState => ({
  waiting: cards.flatMap(({ id }) => (id === example ? [] : [id])),
  placed: example === undefined ? [] : [example],
  last: { kind: 'start' },
  moves: 0,
})

export const isSorted = ({ waiting }: TrayState): boolean =>
  waiting.length === 0

export const judge = (
  spec: SortingTraySpec,
  card: Card,
  place: string,
): Verdict => {
  if (card.group === place) return 'right'
  const isAround =
    spec.layout === 'rings' &&
    place !== OUTSIDE &&
    depthOf(spec, place) < depthOf(spec, card.group)
  return isAround ? 'deeper' : 'wrong'
}

/** Puts the card in hand somewhere. It only leaves the hand if it belongs. */
export const placeCard = (
  spec: SortingTraySpec,
  state: TrayState,
  place: string,
): TrayState => {
  const [id, ...waiting] = state.waiting
  const card = spec.cards.find((item) => item.id === id)
  if (!card) return state
  const verdict = judge(spec, card, place)
  const moves = state.moves + 1
  const last = { kind: 'move', card: card.id, place, verdict } as const
  return verdict === 'right'
    ? { waiting, placed: [...state.placed, card.id], last, moves }
    : { ...state, last, moves }
}

/** The card in hand goes to the end of the line. */
export const leaveCard = (state: TrayState): TrayState => {
  const [first, ...rest] = state.waiting
  return first === undefined || rest.length === 0
    ? state
    : { ...state, waiting: [...rest, first], last: { kind: 'later' } }
}

export const openCard = (state: TrayState, card: string): TrayState => ({
  ...state,
  last: { kind: 'open', card },
})

/**
 * Why a card does not go somewhere. What keeps it out of a ring also keeps it
 * out of the rings inside that one, so the widest reason answers for them.
 */
export const whyNot = (
  spec: SortingTraySpec,
  { group, nearMisses = [] }: Card,
  place: string,
  locale: Locale,
): string | null => {
  const own = nearMisses.find((miss) => miss.group === place)
  if (own || spec.layout !== 'rings') return own?.why[locale] ?? null
  const between = spec.groups.find(
    ({ id }) =>
      depthOf(spec, id) > depthOf(spec, group) &&
      depthOf(spec, id) < depthOf(spec, place) &&
      nearMisses.some((miss) => miss.group === id),
  )
  const wider = nearMisses.find((miss) => miss.group === between?.id)
  return wider?.why[locale] ?? null
}

/** The rings around a place, from the widest one. */
export const ringsAround = (spec: SortingTraySpec, place: string): Place[] =>
  spec.layout === 'rings'
    ? spec.groups.slice(0, Math.max(0, depthOf(spec, place) - 1))
    : []

const numberOf = ({ cards }: SortingTraySpec, id: string): number =>
  cards.findIndex((card) => card.id === id) + 1

const labelOf = (spec: SortingTraySpec, place: string, locale: Locale) =>
  placesOf(spec).find(({ id }) => id === place)?.label[locale] ?? ''

/** Some cards are questions and some are names, so not all end in a period. */
const asSentence = (text: string): string =>
  /[.?!…]$/.test(text) ? text : `${text}.`

const readPlaced = (
  spec: SortingTraySpec,
  card: Card,
  locale: Locale,
): Pick<TrayReading, 'lead' | 'body' | 'more'> => {
  const rings = ringsAround(spec, card.group)
  const more = [
    ...(spec.backLabel && card.back
      ? [`${spec.backLabel[locale]}: ${asSentence(card.back[locale])}`]
      : []),
    ...(rings.length > 0
      ? [
          fillText(SORTING_TRAY_TEXT.around[locale], {
            rings: rings.map(({ label }) => label[locale]).join(', '),
          }),
        ]
      : []),
  ]
  return {
    lead: fillText(SORTING_TRAY_TEXT.placed[locale], {
      number: numberOf(spec, card.id),
      group: labelOf(spec, card.group, locale),
    }),
    body: card.reason[locale],
    more: more.join(' ') || null,
  }
}

const readStart = (
  spec: SortingTraySpec,
  state: TrayState,
  locale: Locale,
): string => {
  const example = spec.cards.find(({ id }) => id === spec.example)
  return fillText(
    SORTING_TRAY_TEXT[example ? 'startExample' : 'start'][locale],
    {
      n: state.waiting.length,
      number: example ? numberOf(spec, example.id) : '',
      reason: example?.reason[locale] ?? '',
    },
  )
}

export const readTray = (
  spec: SortingTraySpec,
  state: TrayState,
  locale: Locale,
): TrayReading => {
  const { last } = state
  const say = (key: keyof typeof SORTING_TRAY_TEXT) =>
    SORTING_TRAY_TEXT[key][locale]
  const plain = (
    body: string,
    mark: TrayReading['mark'] = null,
  ): TrayReading => ({ mark, lead: null, body, more: null })
  if (last.kind === 'start') return plain(readStart(spec, state, locale))
  if (last.kind === 'later') return plain(say('left'))
  const card = spec.cards.find(({ id }) => id === last.card)
  if (!card) return plain('')
  if (last.kind === 'open') {
    const placed = readPlaced(spec, card, locale)
    const body = `${asSentence(card.text[locale])} ${placed.body}`
    return { ...placed, body, mark: null }
  }
  if (last.verdict === 'right')
    return { ...readPlaced(spec, card, locale), mark: 'right' }
  const isDeeper = last.verdict === 'deeper'
  const why = whyNot(spec, card, last.place, locale)
  const unexplained = spec.layout === 'rings' ? 'notHereInRings' : 'notHere'
  const other = say(isDeeper ? 'deeper' : unexplained)
  return plain(why ? `${why} ${say('inHand')}` : other, last.verdict)
}

export const viewHand = (
  spec: SortingTraySpec,
  { waiting }: TrayState,
  locale: Locale,
): HandView | null => {
  const card = spec.cards.find(({ id }) => id === waiting[0])
  if (!card) return null
  const number = numberOf(spec, card.id)
  return {
    number,
    count: fillText(SORTING_TRAY_TEXT.cardOf[locale], {
      at: number,
      total: spec.cards.length,
    }),
    text: card.text[locale],
    isLast: waiting.length === 1,
  }
}

/** A card also counts in the rings around its own. */
const countIn = (
  spec: SortingTraySpec,
  { placed }: TrayState,
  place: string,
): number =>
  spec.cards.filter(
    ({ id, group }) =>
      placed.includes(id) &&
      [group, ...ringsAround(spec, group).map((ring) => ring.id)].includes(
        place,
      ),
  ).length

/** The card the reading talks about, when it is in its place. */
const litCard = (
  spec: SortingTraySpec,
  { last }: TrayState,
): { id: string; tone: 'right' | 'open' } | null => {
  if (last.kind === 'start')
    return spec.example === undefined
      ? null
      : { id: spec.example, tone: 'open' }
  if (last.kind === 'open') return { id: last.card, tone: 'open' }
  return last.kind === 'move' && last.verdict === 'right'
    ? { id: last.card, tone: 'right' }
    : null
}

/** How each place looks: lit by a card, or marked by the last miss. */
const toneOf = (
  spec: SortingTraySpec,
  state: TrayState,
  place: string,
): ZoneTone => {
  const { last } = state
  if (last.kind === 'move' && last.verdict !== 'right')
    return last.place === place ? last.verdict : 'idle'
  const lit = litCard(spec, state)
  const group = spec.cards.find(({ id }) => id === lit?.id)?.group
  if (!lit || group === undefined) return 'idle'
  const isLit =
    group === place || ringsAround(spec, group).some(({ id }) => id === place)
  return isLit ? lit.tone : 'idle'
}

export const viewZones = (
  spec: SortingTraySpec,
  state: TrayState,
  locale: Locale,
): Record<string, ZoneView> => {
  const say = (key: keyof typeof SORTING_TRAY_TEXT, values = {}) =>
    fillText(SORTING_TRAY_TEXT[key][locale], values)
  const where = ({ id }: Place): string | undefined => {
    const at = depthOf(spec, id)
    if (spec.layout === 'columns') return undefined
    if (spec.layout === 'stages')
      return say('stage', { at, total: spec.groups.length })
    if (id === OUTSIDE) return say('outside')
    const ring = ringsAround(spec, id).at(-1)
    return ring && say('inside', { ring: ring.label[locale] })
  }
  return Object.fromEntries(
    placesOf(spec).map((place) => [
      place.id,
      {
        name: [
          place.label[locale],
          place.hint?.[locale],
          where(place),
          say('count', { n: countIn(spec, state, place.id) }),
        ]
          .filter(Boolean)
          .join('. '),
        tone: toneOf(spec, state, place.id),
      },
    ]),
  )
}

export const viewCards = (
  spec: SortingTraySpec,
  state: TrayState,
  locale: Locale,
): Record<string, CardView> => {
  const lit = litCard(spec, state)
  return Object.fromEntries(
    spec.cards.map(({ id, back, text, group }) => [
      id,
      {
        name: [
          `${numberOf(spec, id)} ${back?.[locale] ?? text[locale]}`,
          ...(back ? [text[locale]] : []),
          labelOf(spec, group, locale),
        ]
          .map(asSentence)
          .join(' '),
        tone: lit?.id === id ? lit.tone : 'idle',
      },
    ]),
  )
}

/** How many cards each place has, for whoever does not see the drawing. */
export const describeTray = (
  spec: SortingTraySpec,
  state: TrayState,
  locale: Locale,
): string =>
  [
    SORTING_TRAY_TEXT[spec.layout === 'rings' ? 'trayOfRings' : 'tray'][locale],
    ...placesOf(spec).map(
      ({ id, label }) => `${label[locale]}: ${countIn(spec, state, id)}.`,
    ),
  ].join(' ')

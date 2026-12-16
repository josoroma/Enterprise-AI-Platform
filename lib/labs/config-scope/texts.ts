import { formatList, formatNumber, upperFirst } from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  CONFIG_SCOPE_TEXT as TEXT,
  NO_PATHS,
} from '@/lib/labs/config-scope/constants'
import type { ConfigScopeSpec } from '@/lib/labs/config-scope/schema'
import type {
  Arrival,
  ConfigScopeView,
  RegionKind,
  RowLine,
  RowView,
  ScopeCard,
  ScopePlace,
  ScopeSession,
  ScopeState,
  ScopeWords,
  SeatView,
  Title,
  Verdict,
} from '@/lib/labs/config-scope/types'
import {
  arrivalOf,
  hasPatterns,
  isShared,
  isWellPlaced,
  placeOf,
  spotOf,
  tokensIn,
} from '@/lib/labs/config-scope/utils'

const baseName = (file: string): string => file.slice(file.lastIndexOf('/') + 1)

/** A session in a sentence: a person, or the file that is open. */
const sayName = (
  { name, said, file = '' }: ScopeSession,
  locale: Locale,
): string => (said ?? name)?.[locale] ?? baseName(file)

/** Whether sessions belong to people. If not, only their files differ. */
const havePeople = ({ sessions }: ConfigScopeSpec): boolean =>
  sessions.some(({ name }) => name !== undefined)

export const chosenCard = (
  { cards }: ConfigScopeSpec,
  { card }: ScopeState,
): ScopeCard | undefined => cards.find(({ id }) => id === card)

/** Who gets the card, who misses it and who has no use for it. */
const sayArrivals = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  card: ScopeCard,
  locale: Locale,
): string => {
  const spot = spotOf(state, card)
  const n = spec.cards.indexOf(card) + 1
  const namesOf = (wanted: Arrival): string[] =>
    spec.sessions
      .filter((session) => arrivalOf(spec, card, spot, session) === wanted)
      .map((session) => sayName(session, locale))
  const say = (text: Localized, names: readonly string[]): string =>
    upperFirst(
      fillText(pick(text, locale), { n, who: formatList(names, locale) }),
      locale,
    )
  const missing = namesOf('missing')
  const extra = namesOf('extra')
  const leaked = namesOf('leaked')
  const arePeople = havePeople(spec)

  if (leaked.length > 0) return say(TEXT.peopleLeaked, leaked)
  if (missing.length + extra.length === 0)
    return say(arePeople ? TEXT.peopleRight : TEXT.filesRight, namesOf('right'))

  const sentences: string[] = []
  if (missing.length > 0)
    sentences.push(
      say(
        arePeople
          ? missing.length === 1
            ? TEXT.peopleMissingOne
            : TEXT.peopleMissingMany
          : TEXT.filesMissing,
        missing,
      ),
    )
  if (extra.length > 0) {
    const isOne = extra.length === 1
    const people =
      missing.length > 0
        ? isOne
          ? TEXT.alsoExtraOne
          : TEXT.alsoExtraMany
        : isOne
          ? TEXT.peopleExtraOne
          : TEXT.peopleExtraMany
    const files = missing.length > 0 ? TEXT.alsoFilesExtra : TEXT.filesExtra
    sentences.push(say(arePeople ? people : files, extra))
  }
  return sentences.join(' ')
}

/** What the chosen card's place does, and why. */
export const readScope = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  locale: Locale,
): Verdict => {
  const card = chosenCard(spec, state)
  if (state.did === 'start' || !card)
    return { isRight: null, lead: pick(spec.opening, locale), why: '' }
  const spot = spotOf(state, card)
  const pattern = card.patterns?.find(({ glob }) => glob === spot.glob)
  const why = pattern?.why ?? card.why[spot.place]
  return {
    isRight: isWellPlaced(spec, card, spot),
    lead: sayArrivals(spec, state, card, locale),
    why: why ? pick(why, locale) : '',
  }
}

const KINDS = {
  home: [TEXT.home, TEXT.homeNote],
  repository: [TEXT.repository, TEXT.repositoryNote],
  machine: [TEXT.machine, TEXT.machineNote],
} satisfies Record<RegionKind, [Localized, Localized]>

const viewRegion = (
  { owner = '' }: ConfigScopeSpec,
  kind: RegionKind,
  locale: Locale,
): Title => ({
  name: fillText(pick(KINDS[kind][0], locale), { owner }),
  note: pick(KINDS[kind][1], locale),
})

/** What a file says that decides who gets it: its `paths`, or a secret. */
const listLines = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  place: ScopePlace,
  locale: Locale,
): RowLine[] => {
  const here = spec.cards.filter(
    (card) => spotOf(state, card).place === place.id,
  )
  if (place.scope === 'rules')
    return hasPatterns(spec)
      ? here.map((card) => ({
          id: card.id,
          name: card.file ?? '',
          note: spotOf(state, card).glob ?? pick(TEXT.noPaths, locale),
        }))
      : []
  return spec.cards.flatMap((card) => {
    if (!card.secret || place.scope === 'machine') return []
    const spot = spotOf(state, card)
    if (spot.place === place.id)
      return [{ id: 'literal', name: card.secret.literal, note: null }]
    // The shared file asks for the value that each computer has.
    return place.scope === 'project' && placeOf(spec, spot)?.scope === 'machine'
      ? [{ id: 'reference', name: card.secret.reference, note: null }]
      : []
  })
}

const viewRow = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  place: ScopePlace,
  locale: Locale,
): Omit<RowView, 'onPress'> => {
  const here = spec.cards.flatMap((card, index) =>
    spotOf(state, card).place === place.id ? [{ card, n: index + 1 }] : [],
  )
  const kind = isShared(place)
    ? 'repository'
    : place.scope === 'user'
      ? 'home'
      : 'machine'
  const lines = listLines(spec, state, place, locale)
  return {
    path: place.path,
    label: [
      fillText(pick(TEXT.file, locale), {
        path: place.path,
        region: viewRegion(spec, kind, locale).name,
        cards:
          here.length === 0
            ? pick(TEXT.fileEmpty, locale)
            : fillText(pick(TEXT.fileCards, locale), {
                cards: formatList(
                  here.map(({ n }) => String(n)),
                  locale,
                ),
              }),
      }),
      ...lines.map(({ name, note }) => [name, note].filter(Boolean).join(': ')),
    ].join(' '),
    lines,
    hint:
      place.scope === 'rules' && lines.length === 0
        ? pick(TEXT.rulesHint, locale)
        : null,
    isLeaking: isShared(place) && here.some(({ card }) => card.secret),
    isChosen: here.some(({ card }) => card.id === state.card),
  }
}

const viewSeat = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  session: ScopeSession,
  locale: Locale,
): SeatView => {
  const { name, file = '', note } = session
  const hasTokens = spec.cards.some(({ tokens }) => tokens !== undefined)
  const tokens = fillText(pick(TEXT.tokens, locale), {
    n: formatNumber(tokensIn(spec, state, session), locale),
  })
  const other = hasTokens ? tokens : (note?.[locale] ?? '')
  return {
    name: name?.[locale] ?? file,
    isCode: name === undefined,
    note: name && file ? file : other,
    isNoteCode: name !== undefined && file !== '',
  }
}

export const viewWords = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  locale: Locale,
  onPress: (place: string) => void,
): ScopeWords => ({
  regions: {
    home: viewRegion(spec, 'home', locale),
    repository: viewRegion(spec, 'repository', locale),
    machine: viewRegion(spec, 'machine', locale),
  },
  sessions: pick(TEXT.sessions, locale),
  rows: Object.fromEntries(
    spec.places.map((place) => [
      place.id,
      {
        ...viewRow(spec, state, place, locale),
        onPress: () => onPress(place.id),
      },
    ]),
  ),
  seats: Object.fromEntries(
    spec.sessions.map((session) => [
      session.id,
      viewSeat(spec, state, session, locale),
    ]),
  ),
})

const SAID = {
  right: TEXT.drawnRight,
  missing: TEXT.drawnMissing,
  extra: TEXT.drawnExtra,
  leaked: TEXT.drawnLeaked,
} satisfies Partial<Record<Arrival, Localized>>

/** The drawing in words: what each session has, misses and does not need. */
export const describeScope = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  locale: Locale,
): string => {
  const sessions = spec.sessions.map((session) => {
    const parts = (['right', 'missing', 'extra', 'leaked'] as const).flatMap(
      (arrival) => {
        const cards = spec.cards.flatMap((card, index) =>
          arrivalOf(spec, card, spotOf(state, card), session) === arrival
            ? [String(index + 1)]
            : [],
        )
        return cards.length === 0
          ? []
          : [
              fillText(pick(SAID[arrival], locale), {
                cards: formatList(cards, locale),
              }),
            ]
      },
    )
    return fillText(pick(TEXT.drawnSession, locale), {
      name: session.name
        ? upperFirst(sayName(session, locale), locale)
        : sayName(session, locale),
      parts: parts.join(', ') || pick(TEXT.drawnNothing, locale),
    })
  })
  return fillText(pick(TEXT.drawing, locale), { sessions: sessions.join(' ') })
}

export const viewLegend = (
  { cards }: ConfigScopeSpec,
  locale: Locale,
): ConfigScopeView['legend'] =>
  (['right', 'missing', 'extra', 'leaked'] as const).flatMap((arrival) =>
    arrival === 'leaked' && !cards.some(({ secret }) => secret)
      ? []
      : [{ arrival, text: pick(TEXT[arrival], locale) }],
  )

/** The `paths` of the chosen card, while it is a rule that can have some. */
export const viewPaths = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  locale: Locale,
): Omit<NonNullable<ConfigScopeView['paths']>, 'onValueChange'> | null => {
  const card = chosenCard(spec, state)
  if (!card?.patterns) return null
  const spot = spotOf(state, card)
  if (placeOf(spec, spot)?.scope !== 'rules') return null
  return {
    label: fillText(pick(TEXT.paths, locale), { file: card.file ?? '' }),
    value: spot.glob ?? NO_PATHS,
    options: [
      { value: NO_PATHS, label: pick(TEXT.noPathsOption, locale) },
      ...card.patterns.map(({ glob }) => ({ value: glob, label: glob })),
    ],
  }
}

export const viewCards = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  locale: Locale,
): ConfigScopeView['cards'] =>
  spec.cards.map((card, index) => ({
    id: card.id,
    text: fillText(pick(TEXT.card, locale), {
      n: index + 1,
      text: pick(card.text, locale),
    }),
    isDone: isWellPlaced(spec, card, spotOf(state, card)),
  }))

export const viewGoal = (
  spec: ConfigScopeSpec,
  { met }: ScopeState,
  locale: Locale,
): ConfigScopeView['goal'] => ({
  reached: met,
  text: pick(
    met ? spec.finding : havePeople(spec) ? TEXT.goalPeople : TEXT.goalFiles,
    locale,
  ),
})

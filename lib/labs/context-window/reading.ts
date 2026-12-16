import {
  formatList,
  formatNumber,
  formatPercent,
  upperFirst,
} from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  CONTEXT_WINDOW_TEXT,
  FATE_TEXT,
  KIND_NAMES,
  LETTERS,
  PICTURE_TEXT,
  READING_TEXT,
} from '@/lib/labs/context-window/constants'
import type { ContextWindowSpec } from '@/lib/labs/context-window/schema'
import type {
  Block,
  FactView,
  KeyItem,
  Kind,
  Request,
  WindowState,
} from '@/lib/labs/context-window/types'
import {
  apartBlocks,
  apartTurn,
  fateAt,
  firstTrouble,
  isEnough,
  listFacts,
  runRequests,
  sumTokens,
} from '@/lib/labs/context-window/utils'

const KINDS: readonly Kind[] = [
  'instructions',
  'tools',
  'kept',
  'summary',
  'messages',
  'result',
]

const tokensOf = (blocks: readonly Block[], kind: Kind): number =>
  sumTokens(blocks.filter((block) => block.kind === kind))

/** What each color of the drawing is, and what it takes in this turn. */
export const viewKey = (
  spec: ContextWindowSpec,
  { turn, choices }: WindowState,
  locale: Locale,
): KeyItem[] => {
  const blocks = runRequests(spec, choices)[turn]?.blocks ?? []
  return KINDS.flatMap((kind) => {
    const tokens = tokensOf(blocks, kind)
    const shared = {
      id: kind,
      kind,
      tokens: formatNumber(tokens, locale),
      isEmpty: tokens === 0,
    }
    if (kind !== 'kept') {
      const { name, short } = KIND_NAMES[kind]
      return [
        { ...shared, name: pick(name, locale), short: pick(short, locale) },
      ]
    }
    if (!spec.keep) return []
    const name = pick(spec.keep.name, locale)
    return [{ ...shared, name, short: name }]
  })
}

export const viewFacts = (
  spec: ContextWindowSpec,
  { turn, choices }: WindowState,
  locale: Locale,
): FactView[] => {
  const requests = runRequests(spec, choices)
  return listFacts(spec).map((fact, index) => {
    const fate = fateAt(spec, choices, requests, fact, turn)
    const state: Localized | null =
      fate === 'pending'
        ? null
        : fate === 'vague' && fact.isGist
          ? FATE_TEXT.gist
          : fate === 'lost' && fact.id === spec.brief?.fact
            ? FATE_TEXT.untold
            : FATE_TEXT[fate]
    const text =
      fate === 'pending' || fate === 'unsent'
        ? CONTEXT_WINDOW_TEXT[fate]
        : fact[fate]
    return {
      id: fact.id,
      letter: LETTERS[index] ?? '',
      name: upperFirst(pick(fact.name, locale), locale),
      fate,
      isGood: isEnough(fact, fate),
      state: state ? pick(state, locale) : '',
      text: text ? pick(text, locale) : '',
    }
  })
}

/** What fills most of a request, and how much of it. */
const largest = (
  spec: ContextWindowSpec,
  { blocks, total }: Request,
  locale: Locale,
) => {
  const [kind = 'messages'] = KINDS.toSorted(
    (a, b) => tokensOf(blocks, b) - tokensOf(blocks, a),
  )
  return {
    kind:
      kind === 'kept'
        ? pick(spec.keep?.name ?? KIND_NAMES.messages.inText, locale)
        : pick(KIND_NAMES[kind].inText, locale),
    share: formatPercent(tokensOf(blocks, kind) / total),
  }
}

/** The first sentence: what the last change did to the turn on screen. */
const readChange = (
  spec: ContextWindowSpec,
  { turn, choices, changed }: WindowState,
  locale: Locale,
): string => {
  const at = turn + 1
  if (!changed) return fillText(pick(READING_TEXT.turn, locale), { at })
  const { control, before } = changed
  if (control === 'brief' && !choices.apart)
    return pick(READING_TEXT.noWindow, locale)
  const starts =
    control === 'apart' || control === 'brief'
      ? apartTurn(spec)
      : control === 'compact'
        ? spec.turns.findIndex(({ id }) => id === spec.compact?.turn)
        : 0
  if (turn < starts)
    return fillText(pick(READING_TEXT.later, locale), { turn: starts + 1 })
  const from = runRequests(spec, before)[turn]?.total ?? 0
  const to = runRequests(spec, choices)[turn]?.total ?? 0
  return fillText(
    pick(from === to ? READING_TEXT.same : READING_TEXT.resized, locale),
    { at, from: formatNumber(from, locale), to: formatNumber(to, locale) },
  )
}

/** The turn's size and what happened to it, or to an earlier one. */
const readRequest = (
  spec: ContextWindowSpec,
  { turn, choices }: WindowState,
  locale: Locale,
): string => {
  const requests = runRequests(spec, choices)
  const request = requests[turn]
  if (!request) return ''
  const values = {
    ...largest(spec, request, locale),
    total: formatNumber(request.total, locale),
    before: formatNumber(request.before, locale),
    capacity: formatNumber(spec.capacity, locale),
  }
  const trouble = firstTrouble(requests.slice(0, turn))
  const earlier =
    trouble < 0
      ? null
      : fillText(
          pick(
            READING_TEXT[
              spec.whenFull === 'reject' ? 'overBefore' : 'autoBefore'
            ],
            locale,
          ),
          { turn: trouble + 1 },
        )
  const now = fillText(
    pick(READING_TEXT[request.event ?? 'size'], locale),
    values,
  )
  return [request.event === 'over' ? null : earlier, now]
    .filter(Boolean)
    .join(' ')
}

/** What became of the facts by this turn. */
const readFacts = (
  spec: ContextWindowSpec,
  state: WindowState,
  locale: Locale,
): string[] => {
  const { turn, choices } = state
  const requests = runRequests(spec, choices)
  const facts = listFacts(spec).map((fact) => ({
    fact,
    fate: fateAt(spec, choices, requests, fact, turn),
  }))
  const known = facts.filter(({ fate }) => fate !== 'pending')
  if (requests[turn]?.event === 'over') return []
  const bad = known.filter(({ fact, fate }) => !isEnough(fact, fate))
  const name = (items: typeof bad) =>
    formatList(
      items.map(({ fact }) => pick(fact.name, locale)),
      locale,
    )
  const untold = bad.filter(({ fact }) => fact.id === spec.brief?.fact)
  const rest = bad.filter((item) => !untold.includes(item))
  const vague = rest.filter(({ fate }) => fate === 'vague')
  const lost = rest.filter(({ fate }) => fate === 'lost')
  const isFolded = (requests[turn]?.folded ?? 0) > 0
  return [
    ...(untold.length > 0 && spec.apart
      ? [
          fillText(pick(READING_TEXT.untold, locale), {
            window: upperFirst(pick(spec.apart.name, locale), locale),
            fact: name(untold),
          }),
        ]
      : []),
    ...(vague.length > 0
      ? [fillText(pick(READING_TEXT.vague, locale), { facts: name(vague) })]
      : []),
    ...(lost.length > 0
      ? [fillText(pick(READING_TEXT.lost, locale), { facts: name(lost) })]
      : []),
    ...(bad.length === 0 &&
    (isFolded || (choices.apart && turn >= apartTurn(spec)))
      ? [pick(READING_TEXT.kept, locale)]
      : []),
  ]
}

export const readWindow = (
  spec: ContextWindowSpec,
  state: WindowState,
  locale: Locale,
): string =>
  [
    readChange(spec, state, locale),
    readRequest(spec, state, locale),
    ...readFacts(spec, state, locale),
  ].join(' ')

/** The drawing in words: every row, the other window and every thread. */
export const describeWindow = (
  spec: ContextWindowSpec,
  state: WindowState,
  locale: Locale,
): string => {
  const { turn, choices } = state
  const requests = runRequests(spec, choices).slice(0, turn + 1)
  const marks: Record<NonNullable<Request['event']>, Localized> = {
    over: PICTURE_TEXT.over,
    auto: CONTEXT_WINDOW_TEXT.auto,
    compact: CONTEXT_WINDOW_TEXT.command,
  }
  const rows = requests.map(({ total, event }, at) => {
    const row = fillText(pick(PICTURE_TEXT.row, locale), {
      at: at + 1,
      total: formatNumber(total, locale),
    })
    return event ? `${row}, ${pick(marks[event], locale)}` : row
  })
  const { apart } = spec
  const threads = viewFacts(spec, state, locale)
    .filter(({ fate }) => fate !== 'pending')
    .map(({ letter, name, state: word }) => `${letter}, ${name}: ${word}`)
  return [
    fillText(pick(PICTURE_TEXT.rows, locale), {
      capacity: formatNumber(spec.capacity, locale),
      rows: rows.join('; '),
    }),
    ...(apart && choices.apart && turn >= apartTurn(spec)
      ? [
          fillText(pick(PICTURE_TEXT.apart, locale), {
            window: upperFirst(pick(apart.name, locale), locale),
            total: formatNumber(sumTokens(apartBlocks(spec, choices)), locale),
            returns: formatNumber(apart.returns, locale),
          }),
        ]
      : []),
    ...(threads.length > 0
      ? [
          fillText(pick(PICTURE_TEXT.threads, locale), {
            threads: threads.join('; '),
          }),
        ]
      : []),
  ].join(' ')
}

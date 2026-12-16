import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  CONTEXT_WINDOW_TEXT,
  LETTERS,
  THINNEST,
} from '@/lib/labs/context-window/constants'
import type { ContextWindowSpec } from '@/lib/labs/context-window/schema'
import type {
  ApartPlace,
  Block,
  Box,
  Choices,
  Fact,
  Frame,
  Kind,
  Request,
  RowPlace,
  ThreadPlace,
  WindowDrawing,
  WindowState,
} from '@/lib/labs/context-window/types'
import {
  apartBlocks,
  apartTurn,
  fateAt,
  keptFacts,
  listFacts,
  runRequests,
  usedAt,
} from '@/lib/labs/context-window/utils'
import { clamp, round } from '@/lib/labs/numbers'

type Slot = { id: string; kind: Kind }

/**
 * Every block a request can have, in order. A row draws them all, the missing
 * ones with no width, so that a change can grow and fold them.
 */
const listSlots = (spec: ContextWindowSpec, turn: number): Slot[] => {
  const kept: Slot[] = spec.keep ? [{ id: 'kept', kind: 'kept' }] : []
  const isAlways = spec.keep?.sent === 'always'
  return [
    { id: 'instructions', kind: 'instructions' },
    { id: 'tools', kind: 'tools' },
    ...(isAlways ? kept : []),
    { id: 'summary', kind: 'summary' },
    ...(isAlways ? [] : kept),
    ...spec.turns
      .slice(0, turn + 1)
      .flatMap(({ id, result }): Slot[] => [
        { id: `messages-${id}`, kind: 'messages' },
        ...(result ? [{ id: `result-${id}`, kind: 'result' as const }] : []),
      ]),
  ]
}

/** One after the other from the left edge, cut where the window ends. */
export const layOut = (
  frame: Frame,
  capacity: number,
  slots: readonly Slot[],
  blocks: readonly Block[],
): (Box & Slot)[] => {
  const scale = (frame.line - frame.left) / capacity
  let x = frame.left
  return slots.map((slot) => {
    const tokens = blocks.find(({ id }) => id === slot.id)?.tokens ?? 0
    const start = Math.min(x, frame.line)
    const width = tokens > 0 ? Math.max(tokens * scale, THINNEST) : 0
    x += width
    return {
      ...slot,
      x: round(start),
      width: round(Math.min(x, frame.line) - start),
    }
  })
}

export const rowY = (frame: Frame, row: number): number =>
  frame.top + row * frame.pitch

const placeRow = (
  spec: ContextWindowSpec,
  frame: Frame,
  requests: readonly Request[],
  state: WindowState,
  row: number,
  locale: Locale,
): RowPlace => {
  const turn = spec.turns[row]
  const request = requests[row]
  const isSent = row <= state.turn
  const base = {
    id: turn?.id ?? '',
    number: row + 1,
    title: turn ? pick(turn.title, locale) : '',
    y: rowY(frame, row),
    isSent,
    isCurrent: row === state.turn,
  }
  if (!request || !isSent)
    return { ...base, blocks: [], over: null, ghost: null, note: null }
  const slots = listSlots(spec, row)
  const places = layOut(frame, spec.capacity, slots, request.blocks)
  const above = requests[row - 1]
  const last = above
    ? layOut(frame, spec.capacity, slots, above.blocks)
    : places.map((place) => ({ ...place, width: 0 }))
  const end = frame.left
  const scale = (frame.line - frame.left) / spec.capacity
  const barEnd = places.reduce((x, box) => Math.max(x, box.x + box.width), end)
  const excess = (request.total - spec.capacity) * scale
  return {
    ...base,
    blocks: places.map((place, index) => ({
      ...place,
      from: {
        x: last[index]?.x ?? place.x,
        width: last[index]?.width ?? 0,
      },
    })),
    over:
      request.event === 'over'
        ? {
            x: frame.line,
            width: round(clamp(excess, frame.over.min, frame.over.max)),
          }
        : null,
    ghost: placeGhost(frame, scale, barEnd, request, locale),
    note: placeNote(spec, frame, places, row, locale),
  }
}

const placeGhost = (
  frame: Frame,
  scale: number,
  barEnd: number,
  { event, before }: Request,
  locale: Locale,
): RowPlace['ghost'] => {
  if (event !== 'auto' && event !== 'compact') return null
  const end = Math.min(frame.left + before * scale, frame.line)
  const width = Math.max(end - barEnd, 0)
  const text = pick(
    CONTEXT_WINDOW_TEXT[event === 'auto' ? 'auto' : 'command'],
    locale,
  )
  const isInside = width > text.length * frame.letter + 4
  return {
    x: round(barEnd),
    width: round(width),
    text,
    textX: round(isInside ? barEnd + width / 2 : barEnd + width + 6),
    isInside,
    isCommand: event === 'compact',
  }
}

/** "42 campos" goes inside the result that has them, where it arrives. */
const placeNote = (
  { turns }: ContextWindowSpec,
  frame: Frame,
  places: readonly (Box & Slot)[],
  row: number,
  locale: Locale,
): RowPlace['note'] => {
  const turn = turns[row]
  const note = turn?.result?.note
  const place = places.find(({ id }) => id === `result-${turn?.id}`)
  if (!note || !place) return null
  const text = pick(note, locale)
  const start = turn.fact?.from === 'result' ? 2 * frame.pin + 7 : 6
  return place.width >= start + text.length * frame.letter + 4
    ? { x: round(place.x + start), text }
    : null
}

/** Where a block holds a fact: near its start, or in its middle if it is thin. */
const insideOf = (frame: Frame, { x, width }: Box): number =>
  Math.min(x + Math.min(width / 2, frame.pin + 2), frame.line - frame.pin - 1)

/** Several facts share a block evenly. */
const shareOf = ({ x, width }: Box, at: number, count: number): number =>
  x + (width * (at + 1)) / (count + 1)

/** Where a row has a fact, or null when nothing of it is left. */
const findFact = (
  spec: ContextWindowSpec,
  frame: Frame,
  choices: Choices,
  { folded }: Request,
  row: RowPlace,
  fact: Fact,
): number | null => {
  const turn = row.number - 1
  const find = (id: string) =>
    row.blocks.find((block) => block.id === id && block.width > 0)
  const said = row.blocks.find(
    ({ id }) => id === `${fact.from}-${spec.turns[fact.turn]?.id}`,
  )
  if (turn === fact.turn) return said ? insideOf(frame, said) : null
  const among = (facts: readonly Fact[]) =>
    facts.findIndex(({ id }) => id === fact.id)
  const kept = keptFacts(spec, choices, turn)
  const block = find('kept')
  if (block && among(kept) >= 0) return shareOf(block, among(kept), kept.length)
  if (fact.turn >= folded) return said ? insideOf(frame, said) : null
  const summary = find('summary')
  const inShort = listFacts(spec).filter(
    (other) => other.turn < folded && !isIn(kept, other),
  )
  return summary ? shareOf(summary, among(inShort), inShort.length) : null
}

const isIn = (facts: readonly Fact[], fact: Fact): boolean =>
  facts.some(({ id }) => id === fact.id)

type Point = { x: number; y: number }

/**
 * A thread from row to row: straight through each bar and curved between them.
 * It has a piece for every row of the job, and the ones that are not drawn
 * shrink to a point, so one shape can turn into another.
 */
const drawPath = (
  frame: Frame,
  points: readonly Point[],
  from: number,
  to: number,
  tail: Point,
): string => {
  const half = frame.bar / 2
  const at = (index: number): Point =>
    points[clamp(index, from, to)] ?? { x: 0, y: 0 }
  const start = at(from)
  const pieces = points.slice(1).map((_, index) => {
    const a = at(index)
    const b = at(index + 1)
    const isDrawn = index >= from && index < to
    const reach = isDrawn ? half : 0
    const middle = (a.y + b.y) / 2
    return [
      `L${round(a.x)} ${round(a.y + reach)}`,
      `C${round(a.x)} ${round(middle)} ${round(b.x)} ${round(middle)}`,
      `${round(b.x)} ${round(b.y - reach)}`,
      `L${round(b.x)} ${round(b.y)}`,
    ].join(' ')
  })
  return [
    `M${round(start.x)} ${round(start.y)}`,
    ...pieces,
    `L${round(tail.x)} ${round(tail.y)}`,
  ].join(' ')
}

const placeThread = (
  spec: ContextWindowSpec,
  frame: Frame,
  state: WindowState,
  requests: readonly Request[],
  rows: readonly RowPlace[],
  fact: Fact,
  letter: string,
): ThreadPlace | null => {
  if (state.turn < fact.turn) return null
  const last = Math.min(state.turn, usedAt(spec, fact) ?? state.turn)
  const places = rows.slice(fact.turn, last + 1).map((row, index) => {
    const request = requests[fact.turn + index]
    return request
      ? findFact(spec, frame, state.choices, request, row, fact)
      : null
  })
  const gone = places.indexOf(null)
  const end = (gone < 0 ? places.length : gone) - 1
  const isVague = (index: number) => {
    const turn = fact.turn + index
    const fate = fateAt(spec, state.choices, requests, fact, turn)
    // The row that used it up says what came of it, not what it was given.
    return turn !== usedAt(spec, fact) && fate === 'vague'
  }
  const turned = places.findIndex((_, index) => isVague(index))
  const points = rows.slice(fact.turn).map((row, index) => ({
    x: places[Math.min(index, end)] ?? 0,
    y: row.y + frame.bar / 2,
  }))
  const first = points[0]
  const final = points[end]
  if (!first || !final) return null
  const tail = gone < 0 ? final : { x: final.x, y: final.y + frame.pitch / 2 }
  const lastExact = turned < 0 ? end : turned - 1
  const isOnlyExact = turned < 0
  const isAlone =
    fact.turn >= (requests[last]?.folded ?? 0) &&
    (end === 0 ||
      !isIn(keptFacts(spec, state.choices, last), fact) ||
      spec.keep?.sent !== 'always')
  return {
    id: fact.id,
    letter,
    pin: first,
    exact: drawPath(
      frame,
      points,
      0,
      lastExact,
      isOnlyExact ? tail : (points[lastExact] ?? final),
    ),
    vague: drawPath(frame, points, isOnlyExact ? end : lastExact, end, tail),
    end: {
      ...tail,
      look: gone >= 0 ? 'lost' : isAlone ? 'dot' : 'none',
    },
  }
}

const placeApart = (
  spec: ContextWindowSpec,
  frame: Frame,
  state: WindowState,
  rows: readonly RowPlace[],
  locale: Locale,
): ApartPlace | null => {
  const { apart, brief } = spec
  if (!apart) return null
  const turn = apartTurn(spec)
  const row = rows[turn]
  const top = rowY(frame, rows.length - 1) + frame.bar + frame.apart.gap
  const textY = top + frame.fontSize
  const y = textY + frame.apart.name - frame.fontSize + 2
  const used = apartBlocks(spec, state.choices)
  const isUsed = state.choices.apart && state.turn >= turn
  const slots: Slot[] = [
    { id: 'own', kind: 'instructions' },
    { id: 'brief', kind: 'messages' },
    { id: 'reading', kind: 'result' },
  ]
  const places = layOut(frame, spec.capacity, slots, isUsed ? used : [])
  const own = places[0]
  const barEnd = places.reduce(
    (x, box) => Math.max(x, box.x + box.width),
    frame.left,
  )
  const rowEnd = (row?.blocks ?? []).reduce(
    (x, box) => Math.max(x, box.x + box.width),
    frame.left,
  )
  const lane = (frame.line + frame.width) / 2
  const out = (row?.y ?? 0) + frame.bar / 2
  const back = y + frame.bar / 2
  const fact = listFacts(spec).findIndex(({ id }) => id === brief?.fact)
  const say = CONTEXT_WINDOW_TEXT
  return {
    name: pick(apart.name, locale),
    status: !state.choices.apart
      ? pick(say.unused, locale)
      : isUsed
        ? fillText(pick(say.returns, locale), {
            tokens: formatNumber(apart.returns, locale),
          })
        : fillText(pick(say.waits, locale), { turn: turn + 1 }),
    textY,
    y,
    isUsed,
    blocks: places.map((place) => ({
      ...place,
      from: { x: frame.left, width: 0 },
    })),
    arrows: [
      { x: round(rowEnd + 5), y: out },
      { x: round(barEnd + 5), y: back },
    ],
    path: [
      `M${round(rowEnd + 6)} ${out}`,
      `H${lane - 6}`,
      `Q${lane} ${out} ${lane} ${out + 6}`,
      `V${back - 6}`,
      `Q${lane} ${back} ${lane - 6} ${back}`,
      `H${round(barEnd + 6)}`,
    ].join(''),
    pin:
      isUsed && own && fact >= 0
        ? {
            letter: LETTERS[fact] ?? '',
            x: round(own.x + own.width),
            isKnown: state.choices.brief,
          }
        : null,
  }
}

export const drawWindow = (
  spec: ContextWindowSpec,
  frame: Frame,
  state: WindowState,
  locale: Locale,
): WindowDrawing => {
  const requests = runRequests(spec, state.choices)
  const rows = spec.turns.map((_, row) =>
    placeRow(spec, frame, requests, state, row, locale),
  )
  const apart = placeApart(spec, frame, state, rows, locale)
  const bottom = apart ? apart.y : rowY(frame, rows.length - 1)
  const limit =
    CONTEXT_WINDOW_TEXT[spec.whenFull === 'reject' ? 'fits' : 'compactsAt']
  return {
    frame,
    height: bottom + frame.bar + 3,
    limit: fillText(pick(limit, locale), {
      capacity: formatNumber(spec.capacity, locale),
    }),
    rows,
    threads: listFacts(spec).flatMap(
      (fact, index) =>
        placeThread(
          spec,
          frame,
          state,
          requests,
          rows,
          fact,
          LETTERS[index] ?? '',
        ) ?? [],
    ),
    apart,
  }
}

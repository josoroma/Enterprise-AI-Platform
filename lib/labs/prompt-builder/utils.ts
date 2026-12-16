import { formatList, formatNumber } from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { OFF } from '@/lib/labs/constants'
import { round } from '@/lib/labs/numbers'
import {
  LANES,
  LETTER_WIDTH,
  MAX_OUT_ROWS,
  PROMPT_BUILDER_TEXT,
} from '@/lib/labs/prompt-builder/constants'
import type {
  AnswerLine,
  Block,
  Box,
  Changes,
  Frame,
  Line,
  Mark,
  Need,
  NeedView,
  Part,
  Piece,
  Place,
  Places,
  PromptBuilderView,
  PromptState,
  Sent,
  Thread,
  Variant,
  WindowDrawing,
} from '@/lib/labs/prompt-builder/types'
import { allChoices, type Choices, firstMatch } from '@/lib/labs/rules'
import type { PromptBuilderSpec } from '@/lib/labs/schema'
import { wrapLines } from '@/lib/labs/text'

/** The lines that come out, in order. A line with no rule that holds is absent. */
export const writeAnswer = (
  lines: readonly Line[],
  choices: Choices,
): (Variant & { id: string })[] =>
  lines.flatMap(({ id, variants }) => {
    const variant = firstMatch(variants, choices)
    return variant ? [{ ...variant, id }] : []
  })

export const countTokens = (
  fixed: number,
  pieces: readonly Piece[],
  choices: Choices,
): number =>
  pieces.reduce(
    (sum, { id, versions }) =>
      sum +
      (versions.find((version) => version.id === choices[id])?.tokens ?? 0),
    fixed,
  )

export const countWords = (text: string): number =>
  text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length

export const needsMet = (
  needs: readonly Need[],
  answer: readonly Variant[],
): string[] =>
  needs
    .filter((need) => {
      if (need.kind === 'says')
        return answer.some(({ meets = [] }) => meets.includes(need.id))
      if (need.kind === 'nothing-made-up')
        return answer.every(
          ({ mark }) => mark !== 'invented' && mark !== 'copied',
        )
      return (['es', 'en'] as const).every(
        (locale) =>
          answer.reduce((sum, { text }) => sum + countWords(text[locale]), 0) <=
          need.max,
      )
    })
    .map(({ id }) => id)

/** The tokens a request can have: the window without the part for the answer. */
export const roomOf = ({ window }: PromptBuilderSpec): number =>
  window ? window.tokens - window.answer : Infinity

const tokensOf = ({ request, pieces }: PromptBuilderSpec, choices: Choices) =>
  countTokens(request.tokens, pieces, choices)

const fits = (spec: PromptBuilderSpec, choices: Choices): boolean =>
  tokensOf(spec, choices) <= roomOf(spec)

/** A request that does not fit is not sent, so it meets nothing. */
const metBy = (spec: PromptBuilderSpec, choices: Choices): string[] =>
  fits(spec, choices)
    ? needsMet(spec.needs, writeAnswer(spec.lines, choices))
    : []

const isGood = (spec: PromptBuilderSpec, choices: Choices): boolean =>
  metBy(spec, choices).length === spec.needs.length

export const everyChoice = ({ pieces }: PromptBuilderSpec): Choices[] =>
  allChoices(
    pieces.map(({ id, versions }) => ({
      id,
      states: [OFF, ...versions.map((version) => version.id)],
    })),
  )

/** The combinations whose answer meets every need, inside the window. */
export const goodAnswers = (spec: PromptBuilderSpec): Choices[] =>
  everyChoice(spec).filter((choices) => isGood(spec, choices))

/** The tokens of the shortest request that meets the challenge. */
export const leastTokens = (spec: PromptBuilderSpec): number =>
  Math.min(...goodAnswers(spec).map((choices) => tokensOf(spec, choices)))

/** With a window, everything goes in at first, which is too much. */
export const startPrompt = ({
  pieces,
  window,
}: PromptBuilderSpec): PromptState => {
  const all = (pick: (piece: Piece) => string | undefined): Choices =>
    Object.fromEntries(pieces.map((piece) => [piece.id, pick(piece) ?? OFF]))
  const kept = all(({ versions }) => versions[0]?.id)
  return {
    now: { choices: window ? kept : all(() => OFF), run: 1 },
    before: null,
    kept,
    met: null,
  }
}

export const choosePiece = (
  spec: PromptBuilderSpec,
  state: PromptState,
  piece: string,
  version: string,
): PromptState => {
  const { now, kept, met } = state
  if (now.choices[piece] === version) return state
  const choices = { ...now.choices, [piece]: version }
  return {
    now: { ...now, choices },
    before: now,
    kept: version === OFF ? kept : { ...kept, [piece]: version },
    met: isGood(spec, choices) ? choices : met,
  }
}

/** Takes a piece out, or puts back the version it had. */
export const togglePiece = (
  spec: PromptBuilderSpec,
  state: PromptState,
  piece: string,
  isOn: boolean,
): PromptState =>
  choosePiece(spec, state, piece, (isOn && state.kept[piece]) || OFF)

export const askAgain = (state: PromptState): PromptState => ({
  ...state,
  now: { ...state.now, run: state.now.run + 1 },
  before: state.now,
})

/** A text of the settings. No line of it ends inside "1 p.m." or "13 h". */
export const readText = (text: Localized, locale: Locale): string =>
  pick(text, locale).replace(/(\d) (?=[ap]\.m\.|h\b)/g, '$1\u00a0')

/**
 * The pieces a line comes from: the one its settings name, and any other its
 * rule asks for. "Last time's cake has nuts, and Nico is allergic" needs the
 * customer's record and also what was said before. What has no facts comes from
 * none. Neither does what was made up, unless its settings name the piece that
 * says the part of it that is true.
 */
const sourcesOf = (
  { mark, from, when }: Variant,
  pieces: readonly Piece[],
): string[] =>
  mark === 'plain' || (mark === 'invented' && !from)
    ? []
    : pieces
        .map(({ id }) => id)
        .filter((id) => id === from || when[id]?.includes(OFF) === false)

const sayLines = (
  { lines, pieces }: PromptBuilderSpec,
  { choices, run }: Sent,
  locale: Locale,
): Omit<AnswerLine, 'status'>[] =>
  writeAnswer(lines, choices).map(({ id, ...variant }, index) => ({
    id,
    number: index + 1,
    text: readText((run % 2 === 0 && variant.again) || variant.text, locale),
    mark: variant.mark,
    from: sourcesOf(variant, pieces),
  }))

/** The answer, with what the last action did to each line. */
export const viewAnswer = (
  spec: PromptBuilderSpec,
  { now, before }: PromptState,
  locale: Locale,
): AnswerLine[] | null => {
  if (!fits(spec, now.choices)) return null
  const old =
    before && fits(spec, before.choices) ? sayLines(spec, before, locale) : null
  return sayLines(spec, now, locale).map((line) => {
    const was = old?.find(({ id }) => id === line.id)
    const isNew = old !== null && !was
    const isChanged = was !== undefined && was.text !== line.text
    return { ...line, status: isNew ? 'new' : isChanged ? 'changed' : null }
  })
}

/** The lines the last action took away, as they were before it. */
export const takenAway = (
  spec: PromptBuilderSpec,
  { now, before }: PromptState,
  locale: Locale,
): Omit<AnswerLine, 'status'>[] => {
  if (!before || !fits(spec, before.choices) || !fits(spec, now.choices))
    return []
  const left = writeAnswer(spec.lines, now.choices)
  return sayLines(spec, before, locale).filter(
    (line) => !left.some(({ id }) => id === line.id),
  )
}

export const listChanges = (
  spec: PromptBuilderSpec,
  state: PromptState,
  locale: Locale,
): Changes => {
  const lines = viewAnswer(spec, state, locale) ?? []
  const numbers = (status: AnswerLine['status']) =>
    lines.flatMap((line) => (line.status === status ? [line.number] : []))
  return {
    changed: numbers('changed'),
    added: numbers('new'),
    removed: takenAway(spec, state, locale).map(({ number }) => number),
    same: numbers(null).length,
  }
}

/** A for the request, then one letter for each piece, in order. */
const letterOf = (index: number): string => String.fromCharCode(65 + index)

/** The request and every piece. One that was left out has no tokens. */
export const listParts = (
  { request, pieces }: PromptBuilderSpec,
  choices: Choices,
  locale: Locale,
): Part[] =>
  [
    { id: '', label: request.label, tokens: request.tokens },
    ...pieces.map(({ id, label, versions }) => ({
      id,
      label,
      tokens: versions.find((one) => one.id === choices[id])?.tokens ?? 0,
    })),
  ].map(({ id, label, tokens }, index) => ({
    id,
    letter: letterOf(index),
    label: pick(label, locale),
    tokens,
  }))

/** The name beside the letter, only when it fits whole. */
const nameIn = (
  label: string,
  { width, height }: Pick<Box, 'width' | 'height'>,
  { hasNames, fontSize }: Frame,
): string[] => {
  if (!hasNames) return []
  const letters = Math.floor((width - 34) / (fontSize * 0.55))
  const lines = wrapLines(label, letters, height < 2.5 * fontSize ? 1 : 2)
  const isWhole =
    lines.join(' ') === label && lines.every(({ length }) => length <= letters)
  return isWhole ? lines : []
}

/**
 * The window as a bar and, under it, what does not fit, at the same scale. The
 * height counts on the longest request, so nothing below the drawing moves
 * while the reader tries pieces.
 */
export const drawWindow = (
  window: NonNullable<PromptBuilderSpec['window']>,
  parts: readonly Part[],
  longest: number,
  frame: Frame,
): WindowDrawing => {
  const edge = 1
  const room = window.tokens - window.answer
  const overflow = Math.max(0, longest - room)
  const perRow = Math.max(window.tokens, overflow / MAX_OUT_ROWS)
  const unit = (frame.width - 2 * edge) / perRow
  const rows = Math.ceil(overflow / perRow)
  const barY = frame.labelHeight
  const rowY = (row: number) =>
    barY + frame.barHeight + 2 * frame.gap + row * (frame.outHeight + frame.gap)
  let at = 0
  const blocks = parts.flatMap<Block>(({ id, letter, label, tokens }) => {
    const pieces: Block[] = []
    const end = at + tokens
    while (at < end) {
      const row = at < room ? -1 : Math.floor((at - room) / perRow)
      const rowStart = row < 0 ? 0 : room + row * perRow
      const rowEnd = row < 0 ? room : rowStart + perRow
      const stop = Math.min(end, rowEnd)
      const size = {
        width: (stop - at) * unit,
        height: row < 0 ? frame.barHeight : frame.outHeight,
      }
      const isNamed = pieces.some(({ name }) => name.length > 0)
      pieces.push({
        key: `${id}-${pieces.length}`,
        x: edge + (at - rowStart) * unit,
        y: row < 0 ? barY : rowY(row),
        ...size,
        letter: size.width >= LETTER_WIDTH ? letter : null,
        name: isNamed ? [] : nameIn(label, size, frame),
        isRequest: id === '',
        isOut: row >= 0,
      })
      at = stop
    }
    return pieces
  })
  return {
    frame,
    height: rowY(rows) - frame.gap + edge,
    bar: {
      x: edge,
      y: barY,
      width: window.tokens * unit,
      height: frame.barHeight,
    },
    answer: {
      x: edge + room * unit,
      y: barY,
      width: window.answer * unit,
      height: frame.barHeight,
    },
    blocks,
  }
}

/** The most tokens the request can have, whatever the reader adds. */
export const longestRequest = ({
  request,
  pieces,
}: PromptBuilderSpec): number =>
  pieces.reduce(
    (sum, { versions }) =>
      sum + Math.max(...versions.map(({ tokens }) => tokens)),
    request.tokens,
  )

/**
 * Beside each other, a thread crosses from the right edge of one port to the
 * left edge of the other. One above the other, it leaves by the left, goes down
 * its own lane and comes back.
 */
export const threadPath = (from: Place, to: Place, lane: number): string => {
  const isBeside = from.x + from.width < to.x
  if (isBeside) {
    const start = round(from.x + from.width)
    const end = round(to.x)
    const middle = round((start + end) / 2)
    return `M${start} ${round(from.y)}C${middle} ${round(from.y)} ${middle} ${round(to.y)} ${end} ${round(to.y)}`
  }
  const x = LANES.first + (lane % LANES.count) * LANES.step
  const down = Math.sign(to.y - from.y) || 1
  const turn = LANES.radius * down
  return [
    `M${round(from.x)} ${round(from.y)}`,
    `Q${x} ${round(from.y)} ${x} ${round(from.y + turn)}`,
    `V${round(to.y - turn)}`,
    `Q${x} ${round(to.y)} ${round(to.x)} ${round(to.y)}`,
  ].join('')
}

/** What an invented line takes from a piece is as true as a given one. */
const threadOf = (mark: Mark): Thread['mark'] =>
  mark === 'copied' || mark === 'gap' ? mark : 'given'

/** One thread from each piece to each of its lines, once both have a place. */
export const drawThreads = (
  lines: readonly AnswerLine[] | null,
  pieces: readonly { id: string }[],
  places: Places | null,
): Thread[] => {
  const sources = pieces
    .map(({ id }) => id)
    .filter((id) => lines?.some(({ from }) => from.includes(id)))
  const threads = (lines ?? []).flatMap(({ id, from, mark }) =>
    from.flatMap<Thread>((piece) => {
      const start = places?.pieces[piece]
      const end = places?.lines[id]
      if (!start || !end) return []
      const look = threadOf(mark)
      return [
        {
          key: `${piece}-${id}-${look}`,
          // The first piece is the farthest on a phone, so its lane is outside.
          path: threadPath(start, end, sources.indexOf(piece)),
          mark: look,
        },
      ]
    }),
  )
  // Threads of one piece share a lane, so a dotted one goes behind a full one.
  return threads.sort(
    (a, b) => Number(b.mark === 'gap') - Number(a.mark === 'gap'),
  )
}

/** "80 tokens", kept on one line. Both editions use the English word. */
export const formatTokens = (count: number, locale: Locale): string =>
  `${formatNumber(count, locale)}\u00a0${count === 1 ? 'token' : 'tokens'}`

const write = (
  text: Localized,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(pick(text, locale), values)

/** Where a line comes from, with the letters or the names of its pieces. */
export const describeOrigin = (
  mark: Mark,
  parts: readonly string[],
  locale: Locale,
): string =>
  write(
    PROMPT_BUILDER_TEXT[
      mark === 'invented' && parts.length > 0 ? 'inventedWith' : mark
    ],
    locale,
    { parts: formatList(parts, locale) },
  )

const sayChanges = (
  { changed, added, removed, same }: Changes,
  locale: Locale,
): string => {
  const { and, restSame } = PROMPT_BUILDER_TEXT
  const say = (numbers: number[], one: Localized, many: Localized): string[] =>
    numbers.length === 0
      ? []
      : [
          write(numbers.length === 1 ? one : many, locale, {
            lines: formatList(
              numbers.map((number) => formatNumber(number, locale)),
              locale,
            ),
          }),
        ]
  const parts = [
    ...say(
      changed,
      PROMPT_BUILDER_TEXT.changedOne,
      PROMPT_BUILDER_TEXT.changedMany,
    ),
    ...say(added, PROMPT_BUILDER_TEXT.addedOne, PROMPT_BUILDER_TEXT.addedMany),
    ...say(
      removed,
      PROMPT_BUILDER_TEXT.removedOne,
      PROMPT_BUILDER_TEXT.removedMany,
    ),
  ]
  if (parts.length === 0) return write(PROMPT_BUILDER_TEXT.same, locale)
  const change = parts.join(pick(and, locale))
  return same > 0 ? write(restSame, locale, { change }) : change
}

/** What the last piece the reader touched did to the answer. */
const sayAction = (
  spec: PromptBuilderSpec,
  state: PromptState,
  locale: Locale,
): string => {
  const { now, before } = state
  const piece = spec.pieces.find(
    ({ id }) => before?.choices[id] !== now.choices[id],
  )
  if (!piece) return ''
  const version = piece.versions.find(({ id }) => id === now.choices[piece.id])
  const text = !version
    ? PROMPT_BUILDER_TEXT.withoutPiece
    : piece.versions.length > 1
      ? PROMPT_BUILDER_TEXT.withVersion
      : PROMPT_BUILDER_TEXT.withPiece
  return write(text, locale, {
    piece: pick(piece.label, locale),
    version: version ? pick(version.label, locale) : '',
    change: sayChanges(listChanges(spec, state, locale), locale),
  })
}

/** Where the lines on screen come from, what is wrong first. */
const sayOrigins = (lines: readonly AnswerLine[], locale: Locale): string => {
  const count = (mark: AnswerLine['mark']) =>
    lines.filter((line) => line.mark === mark).length
  const wrong = [
    { n: count('copied'), text: PROMPT_BUILDER_TEXT.countCopied },
    { n: count('invented'), text: PROMPT_BUILDER_TEXT.countInvented },
  ].flatMap(({ n, text }) => (n > 0 ? [write(text, locale, { n })] : []))
  if (wrong.length > 0) return wrong.join(' ')
  return write(
    count('gap') > 0 ? PROMPT_BUILDER_TEXT.honest : PROMPT_BUILDER_TEXT.clean,
    locale,
  )
}

/**
 * What asking again did. An answer that stays the same can be wrong, as the one
 * copied from the example is, so it also says where its lines come from.
 */
const sayAsked = (lines: readonly AnswerLine[], locale: Locale): string => {
  const other = lines.find(({ status }) => status !== null)
  if (!other)
    return `${write(PROMPT_BUILDER_TEXT.askedSame, locale)} ${sayOrigins(lines, locale)}`
  const { number: n, text } = other
  return write(PROMPT_BUILDER_TEXT.askedChanged, locale, { n, text })
}

const tooMany = (
  spec: PromptBuilderSpec,
  { now }: PromptState,
  locale: Locale,
): string => formatTokens(tokensOf(spec, now.choices) - roomOf(spec), locale)

/** What the sheet says while the request does not fit. */
export const describeNoAnswer = (
  spec: PromptBuilderSpec,
  state: PromptState,
  locale: Locale,
): string =>
  write(PROMPT_BUILDER_TEXT.noAnswer, locale, {
    tokens: tooMany(spec, state, locale),
  })

export const describePrompt = (
  spec: PromptBuilderSpec,
  state: PromptState,
  locale: Locale,
): string => {
  const { now, before } = state
  const lines = viewAnswer(spec, state, locale)
  if (!lines)
    return write(PROMPT_BUILDER_TEXT.tooLong, locale, {
      tokens: tooMany(spec, state, locale),
    })
  const origins = sayOrigins(lines, locale)
  if (!before) return `${write(PROMPT_BUILDER_TEXT.alone, locale)} ${origins}`
  if (before.run !== now.run) return sayAsked(lines, locale)
  if (!fits(spec, before.choices))
    return `${write(PROMPT_BUILDER_TEXT.fits, locale, {
      n: formatNumber(roomOf(spec) - tokensOf(spec, now.choices), locale),
    })} ${origins}`
  return `${sayAction(spec, state, locale)} ${origins}`
}

export const viewNeeds = (
  spec: PromptBuilderSpec,
  { now }: PromptState,
  locale: Locale,
): NeedView[] => {
  const met = metBy(spec, now.choices)
  const words = sayLines(spec, now, locale).reduce(
    (sum, { text }) => sum + countWords(text),
    0,
  )
  return spec.needs.map((need) => ({
    id: need.id,
    label: pick(need.label, locale),
    isMet: met.includes(need.id),
    note:
      need.kind === 'words' && fits(spec, now.choices)
        ? write(PROMPT_BUILDER_TEXT.wordsNow, locale, {
            n: formatNumber(words, locale),
          })
        : null,
  }))
}

/** Once met, it says why, and whether fewer tokens were enough. */
export const describeGoal = (
  spec: PromptBuilderSpec,
  { met }: PromptState,
  least: number,
  locale: Locale,
): string => {
  const { goal, goalWindow, leaner, leanest } = PROMPT_BUILDER_TEXT
  if (!met)
    return write(spec.window ? goalWindow : goal, locale, {
      n: formatNumber(spec.needs.length, locale),
    })
  const used = tokensOf(spec, met)
  return `${pick(spec.finding, locale)} ${write(
    used > least ? leaner : leanest,
    locale,
    {
      tokens: formatTokens(used, locale),
      n: formatNumber(spec.needs.length, locale),
    },
  )}`
}

/** The window in words: how full it is and with what. */
export const describeWindow = (
  window: NonNullable<PromptBuilderSpec['window']>,
  parts: readonly Part[],
  locale: Locale,
): Omit<NonNullable<PromptBuilderView['window']>, 'narrow' | 'wide'> => {
  const room = window.tokens - window.answer
  const used = parts.reduce((sum, { tokens }) => sum + tokens, 0)
  const isOver = used > room
  const number = (value: number) => formatNumber(value, locale)
  const status = write(
    isOver ? PROMPT_BUILDER_TEXT.over : PROMPT_BUILDER_TEXT.free,
    locale,
    { n: number(Math.abs(room - used)) },
  )
  return {
    title: write(PROMPT_BUILDER_TEXT.window, locale, {
      tokens: formatTokens(window.tokens, locale),
    }),
    status,
    isOver,
    forRequest: write(PROMPT_BUILDER_TEXT.forRequest, locale, {
      n: number(room),
    }),
    forAnswer: write(PROMPT_BUILDER_TEXT.forAnswer, locale, {
      n: number(window.answer),
    }),
    picture: write(PROMPT_BUILDER_TEXT.picture, locale, {
      window: number(window.tokens),
      answer: number(window.answer),
      used: number(used),
      room: number(room),
      parts: parts
        .filter(({ tokens }) => tokens > 0)
        .map(({ label, tokens }) => `${label}, ${number(tokens)}`)
        .join('; '),
      status,
    }),
  }
}

export const titleNeeds = (
  needs: readonly NeedView[],
  locale: Locale,
): string =>
  write(PROMPT_BUILDER_TEXT.needs, locale, {
    n: formatNumber(needs.filter(({ isMet }) => isMet).length, locale),
    total: formatNumber(needs.length, locale),
  })

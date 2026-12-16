import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  GOAL_LETTERS,
  SPACE_MARK,
  TOKEN_SPLITTER_TEXT,
  UNKNOWN_ID,
} from '@/lib/labs/token-splitter/constants'
import type {
  Cell,
  CountedPair,
  CountedWord,
  Drawing,
  Frame,
  Merge,
  PlacedToken,
  SavedTokenizer,
  Split,
  Stage,
  Stat,
  Token,
  Tokenizer,
  TokenSplitterView,
} from '@/lib/labs/token-splitter/types'

const CHARACTERS = new Intl.Segmenter('en', { granularity: 'grapheme' })

/** A word, a number or punctuation, with the space before it. */
const CHUNK = / ?[\p{L}\p{M}]+| ?\p{N}+| ?[^\s\p{L}\p{M}\p{N}]+/gu

const LETTER = /^\p{L}/u

const WORD = /^[\p{L}\p{N}]/u

/** Emoji and East Asian characters, which are two columns wide. */
const WIDE =
  /\p{Emoji_Presentation}|\p{Extended_Pictographic}|[ᄀ-ᇿ⺀-꓏가-힣豈-﫿！-｠]/u

/** What a reader calls a character: an ñ or an emoji is one, however stored. */
export const splitCharacters = (text: string): string[] =>
  [...CHARACTERS.segment(text.normalize('NFC').replace(/\s/gu, ' '))].map(
    ({ segment }) => segment,
  )

const toTokens = (characters: readonly string[]): Token[] =>
  characters.map((text, start) => ({ text, start, size: 1, seam: null }))

/** Joins every `left` that has `right` after it, from left to right. */
export const joinPair = (
  tokens: readonly Token[],
  { left, right }: Merge,
): Token[] => {
  const joined: Token[] = []
  for (const token of tokens) {
    const previous = joined.at(-1)
    if (previous?.text === left && token.text === right)
      joined[joined.length - 1] = {
        text: left + right,
        start: previous.start,
        size: previous.size + token.size,
        seam: previous.size,
      }
    else joined.push(token.seam === null ? token : { ...token, seam: null })
  }
  return joined
}

/**
 * A word or a number counts with and without a space before it: it can also
 * open a text, and a reader who types it alone should get the same pieces.
 * Punctuation counts only as it was written.
 */
const countWords = (sentences: readonly string[]): CountedWord[] => {
  const counts = new Map<string, number>()
  for (const chunk of sentences.flatMap((text) => text.match(CHUNK) ?? [])) {
    const word = chunk.trimStart()
    for (const form of WORD.test(word) ? [word, ` ${word}`] : [chunk])
      counts.set(form, (counts.get(form) ?? 0) + 1)
  }
  return [...counts].map(([word, count]) => ({
    tokens: toTokens(splitCharacters(word)),
    count,
  }))
}

/** Ties go to the pair that sorts first, so learning always ends the same. */
const goesFirst = (pair: CountedPair, other: CountedPair): boolean =>
  pair.count === other.count ? pair.key < other.key : pair.count > other.count

const mostFrequentPair = (
  words: readonly CountedWord[],
): CountedPair | null => {
  const pairs = new Map<string, CountedPair>()
  for (const { tokens, count } of words) {
    let left: string | null = null
    for (const { text: right } of tokens) {
      if (left !== null) {
        const key = `${left}\n${right}`
        const pair = pairs.get(key)
        if (pair) pair.count += count
        else pairs.set(key, { key, left, right, count })
      }
      left = right
    }
  }
  let best: CountedPair | null = null
  for (const pair of pairs.values())
    if (!best || goesFirst(pair, best)) best = pair
  return best
}

/** Characters first and then every merge, in the order they were learned. */
const numberTokens = (
  characters: readonly string[],
  merges: readonly Merge[],
): Tokenizer['ids'] => {
  const vocabulary = new Set([
    ...characters,
    ...merges.map(({ left, right }) => left + right),
  ])
  return new Map(
    [...vocabulary].map((text, index) => [text, UNKNOWN_ID + 1 + index]),
  )
}

/**
 * Byte pair encoding on characters, as Sennrich et al. (2016) adapted it to
 * words: keep joining the most frequent pair. The space before a word marks
 * where it starts; the paper marks where it ends.
 */
export const learnTokenizer = (
  sentences: readonly string[],
  minCount: number,
): Tokenizer => {
  let words = countWords(sentences)
  const characters = new Set(
    words.flatMap(({ tokens }) => tokens.map(({ text }) => text)),
  )
  const merges: Merge[] = []
  let pair = mostFrequentPair(words)
  while (pair && pair.count >= minCount) {
    const merge = { left: pair.left, right: pair.right }
    merges.push(merge)
    words = words
      .map(({ tokens, count }) => ({ tokens: joinPair(tokens, merge), count }))
      .filter(({ tokens }) => tokens.length > 1)
    pair = mostFrequentPair(words)
  }
  return {
    merges,
    ids: numberTokens([...characters].sort(), merges),
    words: sentences.join(' ').match(/[\p{L}\p{N}]+/gu)?.length ?? 0,
  }
}

/** Reads back what `learnTokenizer` found, without learning it again. */
export const loadTokenizer = ({
  characters,
  merges: saved,
  words,
}: SavedTokenizer): Tokenizer => {
  const unmark = (text: string) => text.replaceAll(SPACE_MARK, ' ')
  const merges = saved
    .trim()
    .split(/\s+/)
    .map((pair) => {
      const [left = '', right = ''] = unmark(pair).split('+')
      return { left, right }
    })
  return { merges, ids: numberTokens([...unmark(characters)], merges), words }
}

/** Every step of a text: the learned merges that change it, in their order. */
export const splitText = (text: string, merges: readonly Merge[]): Split => {
  const characters = splitCharacters(text)
  let tokens = toTokens(characters)
  const stages: Split['stages'] = [{ tokens, joined: null }]
  for (const merge of merges) {
    const next = joinPair(tokens, merge)
    const places = tokens.length - next.length
    if (places === 0) continue
    stages.push({ tokens: next, joined: { ...merge, places } })
    tokens = next
  }
  return { characters, stages }
}

const stageAt = ({ stages }: Split, step: number): Stage =>
  stages[step] ?? stages[0]

const isLastStep = ({ stages }: Split, step: number): boolean =>
  step === stages.length - 1

/**
 * The word that meets the goal: long enough, and with every letter in a token
 * of its own once no merges are left.
 */
export const findGoalWord = (split: Split, step: number): string | null => {
  if (!isLastStep(split, step)) return null
  const { characters } = split
  const starts = new Set(stageAt(split, step).tokens.map(({ start }) => start))
  let word: string[] = []
  let loose = true
  // The extra turn closes a word that ends the text.
  for (let index = 0; index <= characters.length; index += 1) {
    const character = characters[index]
    if (character !== undefined && LETTER.test(character)) {
      if (word.length > 0 && !starts.has(index)) loose = false
      word.push(character)
      continue
    }
    if (loose && word.length >= GOAL_LETTERS) return word.join('')
    word = []
    loose = true
  }
  return null
}

const columnsOf = (character: string): number => (WIDE.test(character) ? 2 : 1)

const tileWidth = (characters: readonly string[], frame: Frame): number =>
  characters.reduce(
    (width, character) => width + columnsOf(character) * frame.column,
    2 * frame.padding,
  )

/**
 * The characters that open a new row, chosen so that each word fits while it
 * is still in single characters. Tokens only get narrower from there, so the
 * rows stay put and a merge moves tiles sideways only.
 */
const breakRows = (
  characters: readonly string[],
  frame: Frame,
): ReadonlySet<number> => {
  const limit = frame.width - 2 * frame.inset + frame.gap
  const wordStarts = characters.flatMap((character, index) =>
    index === 0 || character === ' ' ? [index] : [],
  )
  const rowStarts = new Set<number>()
  let used = 0
  wordStarts.forEach((start, order) => {
    const width = characters
      .slice(start, wordStarts[order + 1])
      .reduce((sum, one) => sum + tileWidth([one], frame) + frame.gap, 0)
    if (used > 0 && used + width > limit) {
      rowStarts.add(start)
      used = 0
    }
    used += width
  })
  return rowStarts
}

/** Only a word longer than a whole row wraps inside itself. */
const placeTokens = (
  characters: readonly string[],
  tokens: readonly Token[],
  rowStarts: ReadonlySet<number>,
  frame: Frame,
): PlacedToken[] => {
  let x = frame.inset
  let row = 0
  return tokens.map((token) => {
    const { start, size } = token
    const width = tileWidth(characters.slice(start, start + size), frame)
    const overflows = x + width > frame.width - frame.inset
    if (start > 0 && (overflows || rowStarts.has(start))) {
      x = frame.inset
      row += 1
    }
    const placed = { token, x, row, width }
    x += width + frame.gap
    return placed
  })
}

const toCells = (
  characters: readonly string[],
  { token: { start, size, seam }, x, row, width }: PlacedToken,
  id: number | null,
  frame: Frame,
): Cell[] => {
  const text = characters.slice(start, start + size)
  let left = x + frame.padding
  return text.map((character, offset) => {
    const room = columnsOf(character) * frame.column
    const folded = { x: left, width: room, shown: false, seam: null, id: null }
    const cell: Cell = {
      index: start + offset,
      character,
      width: WIDE.test(character) ? frame.fontSize : frame.column,
      x: left + room / 2,
      y: frame.inset + row * frame.rowHeight,
      tile:
        offset > 0
          ? folded
          : {
              x,
              width,
              shown: true,
              seam:
                seam === null
                  ? null
                  : tileWidth(text.slice(0, seam), frame) - frame.padding,
              id,
            },
    }
    left += room
    return cell
  })
}

/** One step as a drawing. Every step of a text has the same height. */
export const drawStep = (
  split: Split,
  step: number,
  ids: Tokenizer['ids'],
  frame: Frame,
): Drawing => {
  const { characters, stages } = split
  const rowStarts = breakRows(characters, frame)
  const place = ({ tokens }: Stage) =>
    placeTokens(characters, tokens, rowStarts, frame)
  const rows = stages.map((stage) => (place(stage).at(-1)?.row ?? 0) + 1)
  const isLast = isLastStep(split, step)
  return {
    frame,
    height: Math.max(frame.minRows, ...rows) * frame.rowHeight,
    cells: place(stageAt(split, step)).flatMap((placed) =>
      toCells(
        characters,
        placed,
        isLast ? (ids.get(placed.token.text) ?? UNKNOWN_ID) : null,
        frame,
      ),
    ),
  }
}

/** A token inside a sentence, where a bare space would go unnoticed. */
const nameToken = (text: string, locale: Locale): string =>
  text === ' '
    ? TOKEN_SPLITTER_TEXT.space[locale]
    : fillText(TOKEN_SPLITTER_TEXT.quoted[locale], {
        word: text.replace(' ', SPACE_MARK),
      })

/** What the drawing shows now, for someone who cannot see it. */
export const describeDrawing = (
  split: Split,
  step: number,
  ids: Tokenizer['ids'],
  locale: Locale,
): string => {
  const { tokens } = stageAt(split, step)
  if (tokens.length === 0) return TOKEN_SPLITTER_TEXT.drawingEmpty[locale]
  const names = tokens.map(({ text }) => {
    const token = nameToken(text, locale)
    return isLastStep(split, step)
      ? fillText(TOKEN_SPLITTER_TEXT.tokenWithId[locale], {
          token,
          id: ids.get(text) ?? UNKNOWN_ID,
        })
      : token
  })
  return fillText(TOKEN_SPLITTER_TEXT.drawing[locale], {
    count: formatNumber(tokens.length, locale),
    tokens: names.join(', '),
  })
}

const describeMerge = (
  { left, right, places }: NonNullable<Stage['joined']>,
  locale: Locale,
): string => {
  const { joined, joinedInPlaces } = TOKEN_SPLITTER_TEXT
  return fillText((places === 1 ? joined : joinedInPlaces)[locale], {
    left: nameToken(left, locale),
    right: nameToken(right, locale),
    joined: nameToken(left + right, locale),
    places: formatNumber(places, locale),
  })
}

/** What this step did and, at the last one, what came out of it. */
export const describeStep = (
  split: Split,
  step: number,
  ids: Tokenizer['ids'],
  locale: Locale,
): string => {
  const say = TOKEN_SPLITTER_TEXT
  const { tokens, joined } = stageAt(split, step)
  if (tokens.length === 0) return say.empty[locale]
  const isLast = isLastStep(split, step)
  if (!joined && !isLast) return say.start[locale]
  const isUnknown = ({ text }: Token) => !ids.has(text)
  return [
    joined && describeMerge(joined, locale),
    joined && isLast && say.finished[locale],
    !joined && say.noMerges[locale],
    isLast && tokens.some(isUnknown) && say.unknown[locale],
  ]
    .filter(Boolean)
    .join(' ')
}

/** What to find and, once the text has it, why it counts. */
export const describeGoal = (
  split: Split,
  step: number,
  locale: Locale,
): TokenSplitterView['goal'] => {
  const { goal, goalHint, goalWhy } = TOKEN_SPLITTER_TEXT
  const word = findGoalWord(split, step)
  return {
    reached: word !== null,
    text:
      word === null
        ? goal[locale]
        : fillText(goalWhy[locale], { word: nameToken(word, locale) }),
    hint: goalHint[locale],
  }
}

export const measureStep = (
  split: Split,
  step: number,
  locale: Locale,
): Stat[] => {
  const characters = split.characters.length
  const tokens = stageAt(split, step).tokens.length
  return [
    { id: 'characters', value: formatNumber(characters, locale) },
    { id: 'tokens', value: formatNumber(tokens, locale) },
    {
      id: 'charactersPerToken',
      value: tokens === 0 ? '–' : formatNumber(characters / tokens, locale, 1),
    },
  ]
}

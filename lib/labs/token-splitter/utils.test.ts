import { describe, expect, it } from 'vitest'

import { COURSES } from '@/lib/catalog/constants'
import { TokenSplitterSpecSchema } from '@/lib/labs/schema'
import {
  CORPUS,
  FRAMES,
  MAX_TEXT_LENGTH,
  MIN_PAIR_COUNT,
  SAVED_TOKENIZER,
  SPACE_MARK,
  TOKEN_SPLITTER_TEXT,
  UNKNOWN_ID,
} from '@/lib/labs/token-splitter/constants'
import type { SavedTokenizer, Tokenizer } from '@/lib/labs/token-splitter/types'
import {
  describeDrawing,
  describeGoal,
  describeStep,
  drawStep,
  findGoalWord,
  joinPair,
  learnTokenizer,
  loadTokenizer,
  measureStep,
  splitCharacters,
  splitText,
} from '@/lib/labs/token-splitter/utils'
import { seeded } from '@/lib/random/utils'

const { merges, ids, words } = loadTokenizer(SAVED_TOKENIZER)

/** Every sample a lesson gives the lab, in both editions. */
const SAMPLES = [
  ...new Set(
    COURSES.flatMap((course) => course.modules)
      .flatMap((unit) => unit.lessons)
      .flatMap((lesson) => lesson.sections)
      .flatMap((section) => section.blocks)
      .flatMap((block) =>
        block.kind === 'lab' && block.lab.id === 'token-splitter'
          ? block.lab.samples.flatMap(({ text }) => [text.es, text.en])
          : [],
      ),
  ),
]

const ODD_TEXTS = [
  '',
  ' ',
  '     ',
  'a',
  'W'.repeat(MAX_TEXT_LENGTH),
  'a '.repeat(MAX_TEXT_LENGTH / 2),
  'mañana'.repeat(MAX_TEXT_LENGTH / 6),
  '🎉'.repeat(MAX_TEXT_LENGTH / 2),
  '👩‍👩‍👧 東京 🇨🇷 Ж electrodomésticos internacionalización',
]

/** Repeatable texts made of words it knows, words it does not and noise. */
const randomTexts = (count: number): string[] => {
  const next = seeded('token-splitter')
  const pieces = [
    ...CORPUS.join(' ').split(' '),
    ...['kiwi', 'XYZ', '🎉', '東', '  ', '7', 'ñ', 'qwrtpsdfghjklzxcvb'],
  ]
  return Array.from({ length: count }, () =>
    Array.from(
      { length: 1 + Math.floor(next() * 12) },
      () => pieces[Math.floor(next() * pieces.length)],
    )
      .join(next() < 0.5 ? ' ' : '')
      .slice(0, MAX_TEXT_LENGTH),
  )
}

/** A tokenizer as `constants.ts` keeps it, ready to paste there. */
const save = ({ merges, ids, words }: Tokenizer): SavedTokenizer => {
  const mark = (text: string) => text.replaceAll(' ', SPACE_MARK)
  const known = [...ids.keys()]
  const pairs = merges.map(({ left, right }) => mark(`${left}+${right}`))
  return {
    characters: mark(
      known.filter((text) => splitCharacters(text).length === 1).join(''),
    ),
    merges: `\n${pairs.join(' ').replace(/(.{1,78})(?: |$)/g, '$1\n')}`,
    words,
  }
}

const split = (text: string) => splitText(text, merges)

const lastStep = (text: string) => split(text).stages.length - 1

const finalTokens = (text: string) =>
  split(text).stages[lastStep(text)]?.tokens.map((token) => token.text)

const read = (text: string, step: number, locale: 'es' | 'en' = 'en') =>
  describeStep(split(text), step, ids, locale)

describe('splitCharacters', () => {
  it('counts what a reader sees as one character', () => {
    expect(splitCharacters('añ🎉👩‍👩‍👧🇨🇷')).toEqual(['a', 'ñ', '🎉', '👩‍👩‍👧', '🇨🇷'])
    expect(splitCharacters('ñ')).toEqual(['ñ'])
  })

  it('treats every kind of space the same', () => {
    expect(splitCharacters('a\tb c')).toEqual(['a', ' ', 'b', ' ', 'c'])
  })
})

describe('learnTokenizer', () => {
  it('joins the most frequent pair first, and then pairs of pairs', () => {
    const toy = learnTokenizer(['low low low lot'], 3)
    expect(toy.merges).toEqual([
      { left: 'l', right: 'o' },
      { left: 'lo', right: 'w' },
      { left: ' ', right: 'low' },
    ])
    expect(toy.words).toBe(4)
  })

  it('is what the lab loads, so the page does not learn it again', () => {
    const learned = learnTokenizer(CORPUS, MIN_PAIR_COUNT)
    const fresh = save(learned)
    expect(
      SAVED_TOKENIZER,
      `The corpus or the rules changed. Set SAVED_TOKENIZER to:\n${fresh.characters}\n${fresh.merges}\n${fresh.words}`,
    ).toEqual(fresh)
    expect(loadTokenizer(SAVED_TOKENIZER)).toEqual(learned)
  })

  it('breaks ties the same way whatever the order of the text', () => {
    const forwards = learnTokenizer(['ab cd ef', 'ab cd ef'], 2)
    const backwards = learnTokenizer(['ef cd ab', 'ef cd ab'], 2)
    expect(backwards.merges).toEqual(forwards.merges)
  })

  it('never joins across a space or from a word to its punctuation', () => {
    for (const { left, right } of merges) {
      expect(right).not.toContain(' ')
      expect(left + right).toMatch(/^ ?(?:[\p{L}]+|\p{N}+|[^\p{L}\p{N}\s]+)$/u)
    }
  })

  it('never joins a space to punctuation, which its text never has', () => {
    for (const { left, right } of merges)
      expect(left + right).not.toMatch(/^ [^\p{L}\p{N}]/u)
  })

  it('gives every token an id of its own and keeps 0 for the unknown', () => {
    expect(new Set(ids.values()).size).toBe(ids.size)
    expect([...ids.values()]).not.toContain(UNKNOWN_ID)
    expect(Math.max(...ids.values())).toBeLessThan(1000)
  })

  it('learns from Spanish and English in similar amounts', () => {
    const half = CORPUS.findIndex((text) => text.startsWith('The '))
    const spanish = learnTokenizer(CORPUS.slice(0, half), MIN_PAIR_COUNT).words
    expect(spanish / words).toBeGreaterThan(0.45)
    expect(spanish / words).toBeLessThan(0.55)
  })
})

describe('joinPair', () => {
  it('joins from left to right and remembers where the halves met', () => {
    const letters = split('aaa').stages[0].tokens
    expect(joinPair(letters, { left: 'a', right: 'a' })).toEqual([
      { text: 'aa', start: 0, size: 2, seam: 1 },
      { text: 'a', start: 2, size: 1, seam: null },
    ])
  })
})

describe('splitText', () => {
  it.each([...SAMPLES, ...ODD_TEXTS, ...randomTexts(40)])(
    'keeps every character of %j at every step',
    (text) => {
      const { characters, stages } = split(text)
      expect(stages[0].tokens).toHaveLength(characters.length)
      for (const { tokens } of stages)
        expect(tokens.map((token) => token.text)).toEqual(
          tokens.map(({ start, size }) =>
            characters.slice(start, start + size).join(''),
          ),
        )
    },
  )

  it('makes fewer tokens at each step', () => {
    for (const text of SAMPLES)
      split(text).stages.forEach(({ tokens, joined }, step, stages) => {
        const before = stages[step - 1]?.tokens.length ?? tokens.length
        expect(before - tokens.length).toBe(joined?.places ?? 0)
      })
  })

  it('makes common words one token and leaves rare ones in pieces', () => {
    expect(finalTokens('La tienda abre mañana')).toEqual([
      'La',
      ' tienda',
      ' abre',
      ' mañana',
    ])
    expect(finalTokens('The store opens tomorrow')).toEqual([
      'The',
      ' store',
      ' opens',
      ' tomorrow',
    ])
    expect(finalTokens('Reembolso del pedido 4821')).toEqual([
      'Reembolso',
      ' del',
      ' pedido',
      ' 4',
      '821',
    ])
    expect(finalTokens('Refund for order 4821')).toEqual([
      'Refund',
      ' for',
      ' order',
      ' 4',
      '821',
    ])
    // The "Tokens and embeddings" lesson quotes these two counts.
    expect(finalTokens('Xiomara compró guayabas')).toHaveLength(12)
    expect(finalTokens('Xiomara bought guavas')).toHaveLength(10)
  })

  it('splits a word the same way with and without a space before it', () => {
    expect(finalTokens('tienda')).toEqual(['tienda'])
  })
})

describe('findGoalWord', () => {
  const goalWord = (text: string) => findGoalWord(split(text), lastStep(text))

  it.each(['kiwi', 'HOLA', 'la pizza', 'kiwi, mañana'])(
    'is met by %s',
    (text) => {
      expect(goalWord(text)).not.toBeNull()
    },
  )

  it.each(['hola', 'tienda', 'XYZ', '1234', '🎉🎉🎉🎉', 'a b c d', ''])(
    'is not met by %j',
    (text) => {
      expect(goalWord(text)).toBeNull()
    },
  )

  it('only counts after the last merge', () => {
    expect(findGoalWord(split('mañana kiwi'), 0)).toBeNull()
    expect(goalWord('mañana kiwi')).toBe('kiwi')
  })
})

describe('drawStep', () => {
  const texts = [...SAMPLES, ...ODD_TEXTS, ...randomTexts(40)]

  describe.each(Object.entries(FRAMES))('%s', (name, frame) => {
    it.each(texts)('fits %j at every step', (text) => {
      const current = split(text)
      const heights = new Set<number>()
      current.stages.forEach(({ tokens }, step) => {
        const { height, cells } = drawStep(current, step, ids, frame)
        heights.add(height)
        const tiles = cells.filter(({ tile }) => tile.shown)
        expect(cells).toHaveLength(current.characters.length)
        expect(tiles).toHaveLength(tokens.length)
        cells.forEach(({ x, y, width, tile }) => {
          const home = tiles.findLast(
            (other) => other.tile.x <= x && other.y === y,
          )
          expect(home).toBeDefined()
          if (!home) return
          expect(x - width / 2).toBeGreaterThanOrEqual(home.tile.x)
          expect(x + width / 2).toBeLessThanOrEqual(
            home.tile.x + home.tile.width,
          )
          expect(tile.x).toBeGreaterThanOrEqual(frame.inset)
          expect(tile.x + tile.width).toBeLessThanOrEqual(
            frame.width - frame.inset,
          )
          expect(
            y + frame.tileHeight + frame.idOffset + frame.inset,
          ).toBeLessThanOrEqual(height)
        })
        tiles.forEach(({ y, tile }, index) => {
          const next = tiles[index + 1]
          if (next?.y !== y) return
          expect(next.tile.x - tile.x - tile.width).toBeCloseTo(frame.gap)
        })
      })
      expect(heights.size).toBe(1)
    })

    it('keeps the text readable and the ids apart', () => {
      const onScreen = name === 'narrow' ? 309 : 672
      expect((frame.idFontSize * onScreen) / frame.width).toBeGreaterThan(12)
      expect((frame.fontSize * onScreen) / frame.width).toBeGreaterThan(12)
      const threeDigits = 3 * 0.6 * frame.idFontSize
      expect(threeDigits).toBeLessThan(
        frame.column + 2 * frame.padding + frame.gap,
      )
    })

    it('gives every sample the same height', () => {
      const heights = SAMPLES.map(
        (text) => drawStep(split(text), 0, ids, frame).height,
      )
      expect(new Set(heights).size).toBe(1)
    })
  })

  it('moves tiles sideways only, unless a word is longer than a row', () => {
    for (const text of SAMPLES) {
      const current = split(text)
      const rows = current.stages.map((_, step) =>
        drawStep(current, step, ids, FRAMES.narrow).cells.map(({ y }) => y),
      )
      for (const row of rows) expect(row).toEqual(rows[0])
    }
  })

  it('shows ids only at the last step', () => {
    const current = split('La 🎉')
    const idsAt = (step: number) =>
      drawStep(current, step, ids, FRAMES.narrow)
        .cells.filter(({ tile }) => tile.shown)
        .map(({ tile }) => tile.id)
    expect(idsAt(0)).toEqual([null, null, null, null])
    expect(idsAt(1)).toEqual([ids.get('La'), ids.get(' '), UNKNOWN_ID])
  })

  it('marks the seam between the two halves', () => {
    const [first] = drawStep(split('La'), 1, ids, FRAMES.narrow).cells
    const { padding, column } = FRAMES.narrow
    expect(first?.tile.seam).toBeCloseTo(padding + column)
  })
})

describe('what the lab says', () => {
  it('names the pair of each step, with its spaces', () => {
    expect(read('La tienda', 0)).toBe(TOKEN_SPLITTER_TEXT.start.en)
    const steps = split('La tienda').stages.map((_, step) =>
      read('La tienda', step, 'es'),
    )
    expect(steps).toContain('Este paso unió el espacio con «t» y formó «␣t».')
  })

  it('counts the places when a pair repeats', () => {
    expect(read('an an', 1)).toContain('made “an” in 2 places.')
  })

  it.each([
    ['', TOKEN_SPLITTER_TEXT.empty.en],
    ['   ', TOKEN_SPLITTER_TEXT.noMerges.en],
    [
      '🎉',
      `${TOKEN_SPLITTER_TEXT.noMerges.en} ${TOKEN_SPLITTER_TEXT.unknown.en}`,
    ],
  ])('explains %j, where nothing can join', (text, expected) => {
    expect(read(text, 0)).toBe(expected)
  })

  it('says what the goal is until it is met, and then why', () => {
    const { goal } = TOKEN_SPLITTER_TEXT
    const text = 'mañana kiwi'
    const goalAt = (step: number) => describeGoal(split(text), step, 'en')
    expect(goalAt(0)).toMatchObject({ reached: false, text: goal.en })
    expect(goalAt(lastStep(text))).toMatchObject({
      reached: true,
      text: expect.stringMatching(/^“kiwi” uses one token per letter/),
    })
  })

  it('describes the drawing at the start, at the end and when empty', () => {
    const current = split('La ')
    expect(describeDrawing(current, 0, ids, 'es')).toBe(
      'Texto dividido en tokens (3): «L», «a», el espacio.',
    )
    expect(describeDrawing(current, 1, ids, 'en')).toBe(
      `Text split into tokens (2): “La” with id ${ids.get('La')}, the space with id ${ids.get(' ')}.`,
    )
    expect(describeDrawing(split(''), 0, ids, 'en')).toBe('No text to split.')
  })

  it('measures each step', () => {
    const values = (text: string, step: number) =>
      measureStep(split(text), step, 'es').map(({ value }) => value)
    const text = 'La tienda abre mañana'
    expect(values(text, 0)).toEqual(['21', '21', '1.0'])
    expect(values(text, lastStep(text))).toEqual(['21', '4', '5.3'])
    expect(values('', 0)).toEqual(['0', '0', '–'])
  })

  it('leaves no gap unfilled', () => {
    for (const text of [...SAMPLES, ...ODD_TEXTS])
      split(text).stages.forEach((_, step) => {
        for (const locale of ['es', 'en'] as const) {
          expect(read(text, step, locale)).not.toMatch(/[{}]|undefined|NaN/)
          expect(read(text, step, locale)).not.toBe('')
          expect(describeGoal(split(text), step, locale).text).not.toMatch(
            /[{}]/,
          )
        }
      })
  })
})

describe('the settings of the lab', () => {
  const accepts = (es: string, en: string): boolean =>
    TokenSplitterSpecSchema.safeParse({
      id: 'token-splitter',
      samples: ['first', 'second'].map((id) => ({
        id,
        label: { es: 'Corto', en: 'Short' },
        text: { es, en },
      })),
    }).success

  it('takes no sample that is longer than the field', () => {
    const longest = 'a'.repeat(MAX_TEXT_LENGTH)
    expect(accepts(longest, longest)).toBe(true)
    expect(accepts(`${longest}a`, longest)).toBe(false)
    expect(accepts(longest, `${longest}a`)).toBe(false)
  })
})

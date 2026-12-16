import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import {
  EMBEDDING_MAP_TEXT,
  MAP,
  MAP_ARTICLES,
  MAP_QUESTIONS,
  MAP_TOPICS,
  MIN_LENGTH,
  TOPIC_ORDER,
} from '@/lib/labs/embedding-map/constants'
import type {
  Arrow,
  MapQuestion,
  MapState,
  Vector,
} from '@/lib/labs/embedding-map/types'
import {
  arrowAt,
  arrowBetween,
  chooseMode,
  chooseQuestion,
  contentWords,
  cosineSimilarity,
  formatBearing,
  formatSimilarity,
  moveArrow,
  normalizeBearing,
  placeArrow,
  placeTopic,
  rankByMeaning,
  rankByWords,
  sharedWords,
  solveMap,
  startMap,
  toVector,
  topicsBetween,
  turnBetween,
  turnByKey,
  viewMap,
  wedgePath,
} from '@/lib/labs/embedding-map/utils'
import { EmbeddingMapSpecSchema } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const { neighbors: NEIGHBORS } = labSample(
  'embedding-map',
  'tokens-and-embeddings',
)

const question = (id: string): MapQuestion => {
  const found = MAP_QUESTIONS.find((item) => item.id === id)
  if (!found) throw new Error(`No question ${id}`)
  return found
}

const numbersByMeaning = (arrow: Arrow): number[] =>
  rankByMeaning(arrow).map(({ article }) => article.number)

const numbersByWords = (id: string, locale: Locale): number[] =>
  rankByWords(question(id).text[locale], locale).map(
    ({ article }) => article.number,
  )

const distance = (a: Vector, b: Vector): number =>
  Math.hypot(a.x - b.x, a.y - b.y)

const everyBearing = Array.from({ length: 360 }, (_, bearing) => bearing)

describe('directions', () => {
  it('measures the shortest turn, clockwise when positive', () => {
    expect(turnBetween(10, 40)).toBe(30)
    expect(turnBetween(40, 10)).toBe(-30)
    expect(turnBetween(350, 10)).toBe(20)
    expect(turnBetween(10, 350)).toBe(-20)
  })

  it('keeps bearings between 0 and 359', () => {
    expect(normalizeBearing(-5)).toBe(355)
    expect(normalizeBearing(360)).toBe(0)
    expect(formatBearing(359.7)).toBe('0°')
  })

  it('swings from one arrow to another by the short way', () => {
    const from = { bearing: 350, length: 1 }
    const to = { bearing: 10, length: 0.5 }
    expect(arrowBetween(from, to, 0)).toEqual(from)
    expect(arrowBetween(from, to, 0.5)).toEqual({ bearing: 0, length: 0.75 })
    expect(arrowBetween(from, to, 1)).toEqual(to)
  })
})

describe('cosine similarity', () => {
  it('is 1, 0 and -1 for equal, right-angled and opposite directions', () => {
    const up = { x: 0, y: 1 }
    expect(cosineSimilarity(up, { x: 0, y: 4 })).toBeCloseTo(1)
    expect(cosineSimilarity(up, { x: 2, y: 0 })).toBeCloseTo(0)
    expect(cosineSimilarity(up, { x: 0, y: -0.5 })).toBeCloseTo(-1)
  })

  it('has an answer for a vector with no length', () => {
    expect(cosineSimilarity({ x: 0, y: 0 }, { x: 1, y: 1 })).toBe(0)
  })

  it('does not change when only the length changes', () => {
    const long = rankByMeaning({ bearing: 77, length: 1 })
    const short = rankByMeaning({ bearing: 77, length: MIN_LENGTH })
    expect(short.map(({ article }) => article.number)).toEqual(
      long.map(({ article }) => article.number),
    )
    short.forEach(({ similarity }, index) =>
      expect(similarity).toBeCloseTo(long[index]?.similarity ?? NaN, 10),
    )
  })

  it('is the cosine of the angle the lab shows', () => {
    for (const bearing of everyBearing)
      for (const { angle, similarity } of rankByMeaning({ bearing, length: 1 }))
        expect(similarity).toBeCloseTo(Math.cos((angle * Math.PI) / 180), 10)
  })

  it('never shows a minus sign on zero', () => {
    expect(formatSimilarity(-0.001, 'es')).toBe('0.00')
    expect(formatSimilarity(-0.126, 'en')).toBe('-0.13')
  })
})

describe('search by meaning', () => {
  it.each(MAP_QUESTIONS)('puts the whole topic of "$id" first', (item) => {
    const own = MAP_ARTICLES.filter(({ topic }) => topic === item.topic)
    const first = rankByMeaning(item.arrow).slice(0, own.length)
    expect(first.map(({ article }) => article.topic)).toEqual(
      own.map(() => item.topic),
    )
  })

  it.each(MAP_QUESTIONS)('has one clear nearest article for "$id"', (item) => {
    const [first, second] = rankByMeaning(item.arrow)
    expect(second.angle - first.angle).toBeGreaterThanOrEqual(4)
  })

  it('finds the article a person would pick', () => {
    expect(
      MAP_QUESTIONS.map(({ id, arrow }) => [id, numbersByMeaning(arrow)[0]]),
    ).toEqual([
      ['money-back', 8],
      ['arrival', 5],
      ['bitter', 1],
      ['password', 10],
    ])
  })
})

describe.each(LOCALES)('search by words in %s', (locale) => {
  it('ignores stop words, punctuation and upper case', () => {
    expect(contentWords('¿Por qué MI café, mi Café?', 'es')).toEqual(['café'])
    expect(contentWords('Why is my coffee, MY Coffee?', 'en')).toEqual([
      'coffee',
    ])
    expect(contentWords('', locale)).toEqual([])
    expect(contentWords(' ¿? … ', locale)).toEqual([])
  })

  it('treats accents typed in two ways as the same word', () => {
    expect(sharedWords('café', 'café', locale)).toEqual(['café'])
  })

  it('leaves every question and title with a word to compare', () => {
    for (const text of [
      ...MAP_QUESTIONS.map((item) => item.text),
      ...MAP_ARTICLES.map((item) => item.title),
    ])
      expect(contentWords(text[locale], locale)).not.toHaveLength(0)
  })

  it('finds nothing for a question with no shared words', () => {
    expect(numbersByWords('money-back', locale)).toEqual([])
  })

  it('is misled by "coffee" in a question about delivery', () => {
    const found = rankByWords(question('arrival').text[locale], locale)
    expect(found.map(({ article }) => article.number)).toEqual([2, 3, 7])
    expect(found.map(({ article }) => article.topic)).not.toContain('shipping')
  })

  it('gives two different questions about coffee the same results', () => {
    expect(numbersByWords('bitter', locale)).toEqual(
      numbersByWords('arrival', locale),
    )
  })

  it('misses the best article for the question about bitter coffee', () => {
    const best = numbersByMeaning(question('bitter').arrow)[0]
    expect(numbersByWords('bitter', locale)).not.toContain(best)
  })

  it('agrees with meaning when the question uses the words of the title', () => {
    const found = rankByWords(question('password').text[locale], locale)
    expect(
      found.map(({ article, words }) => [article.number, words.length]),
    ).toEqual([
      [10, 2],
      [6, 1],
    ])
    expect(numbersByMeaning(question('password').arrow)[0]).toBe(10)
  })
})

describe('the challenge', () => {
  it('is not solved by any question on the list', () => {
    for (const { arrow } of MAP_QUESTIONS)
      expect(topicsBetween(arrow)).toBeNull()
  })

  it('can be solved between every two neighboring topics', () => {
    const pairs = everyBearing.map((bearing) =>
      topicsBetween({ bearing, length: 1 })?.join(),
    )
    expect(new Set(pairs.filter(Boolean))).toEqual(
      new Set([
        'brewing,shipping',
        'shipping,refunds',
        'refunds,account',
        'brewing,account',
      ]),
    )
  })

  it('can be solved from every question with the arrow keys alone', () => {
    for (const { arrow } of MAP_QUESTIONS) {
      const turns = Array.from({ length: 72 }).reduce<Arrow[]>(
        (path) => [
          ...path,
          turnByKey(path.at(-1) ?? arrow, 'ArrowRight', false) ?? arrow,
        ],
        [],
      )
      expect(turns.some((turn) => topicsBetween(turn) !== null)).toBe(true)
    }
  })

  it('is met where the arrow stops, and stays met', () => {
    const between = moveArrow(startMap(), { bearing: 90, length: 1 })
    expect(between.solved).toBeNull()
    const solved = solveMap(between)
    expect(solved.solved).toEqual(['shipping', 'refunds'])
    const hint = (state: MapState) => viewMap(state, NEIGHBORS, 'en').hint
    expect(hint(between)).toBe(EMBEDDING_MAP_TEXT.meaningHint.en)
    expect(hint(solved)).toBe(EMBEDDING_MAP_TEXT.solvedHint.en)
    expect(hint({ ...solved, mode: 'words' })).toBe(
      EMBEDDING_MAP_TEXT.wordsHint.en,
    )
    expect(
      solveMap(moveArrow(solved, { bearing: 180, length: 1 })).solved,
    ).toEqual(['shipping', 'refunds'])
    expect(chooseQuestion(solved, 'bitter').solved).not.toBeNull()
  })

  it('is not met next to a single topic', () => {
    const start = startMap()
    expect(solveMap(start)).toBe(start)
  })
})

describe('moving the arrow', () => {
  const start = startMap()

  it('tells a turn from a change of length', () => {
    const { bearing, length } = start.arrow
    expect(moveArrow(start, { bearing: bearing + 5, length }).lastChange).toBe(
      'direction',
    )
    expect(moveArrow(start, { bearing, length: 0.5 }).lastChange).toBe('length')
  })

  it('describes a long drag by where it began', () => {
    const began = { bearing: 100, length: 1 }
    const middle = moveArrow(start, { bearing: 120, length: 1 }, began)
    const end = moveArrow(middle, { bearing: 120.1, length: 0.9 }, began)
    expect(end.lastChange).toBe('direction')
  })

  it('stays the same when nothing moved', () => {
    expect(moveArrow(start, start.arrow)).toBe(start)
    expect(moveArrow(start, { ...start.arrow, length: 2 })).toBe(start)
  })

  it('keeps the arrow long enough to point somewhere', () => {
    expect(moveArrow(start, { bearing: -10, length: 0 }).arrow).toEqual({
      bearing: 350,
      length: MIN_LENGTH,
    })
  })

  it('goes back to the question to search by its words', () => {
    const moved = moveArrow(start, { bearing: 200, length: 0.5 })
    const words = chooseMode(moved, 'words')
    expect(words).toMatchObject({
      mode: 'words',
      moved: false,
      arrow: start.question.arrow,
    })
  })

  it('ignores a question that does not exist', () => {
    expect(chooseQuestion(start, 'nope').question).toBe(start.question)
  })

  it('turns and stretches with the keyboard', () => {
    const arrow = { bearing: 128.4, length: 0.8 }
    expect(turnByKey(arrow, 'ArrowRight', false)?.bearing).toBe(133)
    expect(turnByKey(arrow, 'ArrowLeft', false)?.bearing).toBe(123)
    expect(turnByKey(arrow, 'ArrowRight', true)?.bearing).toBe(143)
    expect(turnByKey(arrow, 'PageUp', false)?.bearing).toBe(143)
    expect(turnByKey(arrow, 'PageDown', false)?.bearing).toBe(113)
    expect(turnByKey(arrow, 'ArrowUp', false)?.length).toBe(0.85)
    expect(turnByKey(arrow, 'ArrowDown', false)?.length).toBe(0.75)
    expect(turnByKey(arrow, 'Home', false)).toEqual({ bearing: 0, length: 0.8 })
    expect(turnByKey(arrow, 'End', false)).toEqual({
      bearing: 359,
      length: 0.8,
    })
    expect(turnByKey(arrow, 'Tab', false)).toBeNull()
    expect(turnByKey(arrow, 'Enter', false)).toBeNull()
  })
})

describe('the pointer', () => {
  const current = { bearing: 45, length: 1 }

  it.each([
    ['narrow', { left: 33, top: 210, width: 309, height: 309 }],
    ['wide', { left: 480, top: -60, width: 416, height: 416 }],
  ])('finds the arrow under it on a %s screen', (_, box) => {
    for (const bearing of everyBearing) {
      const arrow = { bearing, length: 0.7 }
      const { x, y } = placeArrow(arrow)
      const scale = box.width / (2 * MAP.half)
      const pointer = {
        x: box.left + box.width / 2 + x * scale,
        y: box.top + box.height / 2 + y * scale,
      }
      const found = arrowAt(pointer, box, current)
      expect(Math.abs(turnBetween(found.bearing, bearing))).toBeLessThan(0.01)
      expect(found.length).toBeCloseTo(0.7, 3)
    }
  })

  it('keeps its direction at the very center', () => {
    const box = { left: 0, top: 0, width: 320, height: 320 }
    expect(arrowAt({ x: 160, y: 160 }, box, current)).toEqual({
      bearing: 45,
      length: MIN_LENGTH,
    })
  })
})

describe('the drawing', () => {
  type Box = { left: number; right: number; top: number; bottom: number }

  const around = ({ x, y }: Vector, radius: number): Box => ({
    left: x - radius,
    right: x + radius,
    top: y - radius,
    bottom: y + radius,
  })

  /** Wider than the widest glyphs of the text font need. */
  const topicBox = (
    topic: (typeof TOPIC_ORDER)[number],
    locale: Locale,
  ): Box => {
    const { x, y, anchor } = placeTopic(topic)
    const width = MAP_TOPICS[topic].name[locale].length * MAP.fontSize * 0.62
    return {
      left: anchor === 'start' ? x : x - width,
      right: anchor === 'start' ? x + width : x,
      top: y - MAP.fontSize,
      bottom: y + MAP.fontSize * 0.3,
    }
  }

  const overlap = (a: Box, b: Box): boolean =>
    a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom

  const isInside = (box: Box): boolean =>
    box.left >= -MAP.half &&
    box.right <= MAP.half &&
    box.top >= -MAP.half &&
    box.bottom <= MAP.half

  const dots = MAP_ARTICLES.map(({ number, arrow }) => ({
    number,
    place: placeArrow(arrow),
  }))

  it('holds the tip of the arrow in every direction', () => {
    for (const bearing of everyBearing)
      expect(
        isInside(around(placeArrow({ bearing, length: 1 }), MAP.tipRadius + 2)),
      ).toBe(true)
  })

  it('holds every article and topic name', () => {
    for (const { place } of dots)
      expect(isInside(around(place, MAP.dotRadius + 1))).toBe(true)
    for (const topic of TOPIC_ORDER)
      for (const locale of LOCALES)
        expect(isInside(topicBox(topic, locale))).toBe(true)
  })

  it('keeps articles apart from each other and from the center', () => {
    for (const { number, place } of dots) {
      expect(distance(place, { x: 0, y: 0 })).toBeGreaterThan(
        2 * MAP.dotRadius + 4,
      )
      for (const other of dots)
        if (other.number > number)
          expect(
            distance(place, other.place),
            `${number} and ${other.number}`,
          ).toBeGreaterThan(2 * MAP.dotRadius + 4)
    }
  })

  it('keeps each question clear of the article numbers', () => {
    for (const { id, arrow } of MAP_QUESTIONS)
      for (const { number, place } of dots)
        expect(
          distance(placeArrow(arrow), place),
          `${id} and ${number}`,
        ).toBeGreaterThan(MAP.tipRadius + MAP.dotRadius + 4)
  })

  it.each(MAP_QUESTIONS)(
    'draws the nearest articles to "$id" nearest to its circle too',
    ({ arrow }) => {
      const tip = placeArrow(arrow)
      const gaps = dots
        .map(({ number, place }) => ({ number, gap: distance(tip, place) }))
        .sort((a, b) => a.gap - b.gap)
      const [first, second] = gaps
      expect(
        gaps.slice(0, NEIGHBORS).map(({ number }) => number),
        'the circles that look nearest',
      ).toEqual(numbersByMeaning(arrow).slice(0, NEIGHBORS))
      // Half a circle is a difference an eye can tell.
      expect((second?.gap ?? 0) - (first?.gap ?? 0)).toBeGreaterThan(
        MAP.dotRadius / 2,
      )
    },
  )

  it('never puts the arrow or an article on a topic name', () => {
    for (const locale of LOCALES)
      for (const topic of TOPIC_ORDER) {
        const name = topicBox(topic, locale)
        for (const { place } of dots)
          expect(overlap(name, around(place, MAP.dotRadius))).toBe(false)
        for (const bearing of everyBearing)
          expect(
            overlap(
              name,
              around(placeArrow({ bearing, length: 1 }), MAP.tipRadius),
            ),
          ).toBe(false)
      }
  })

  it('writes at 12px or more on a 375px screen', () => {
    const drawingWidth = 309
    const scale = drawingWidth / (2 * MAP.half)
    expect(MAP.fontSize * scale).toBeGreaterThanOrEqual(12)
    expect(2 * MAP.fontSize * 0.6).toBeLessThan(2 * MAP.dotRadius - 4)
  })

  it('numbers the articles clockwise, in order, next to their topic', () => {
    expect(MAP_ARTICLES.map(({ number }) => number)).toEqual(
      MAP_ARTICLES.map((_, index) => index + 1),
    )
    for (const { topic, arrow } of MAP_ARTICLES) {
      const { x, y } = placeArrow(arrow)
      const { corner } = MAP_TOPICS[topic]
      expect([Math.sign(x), Math.sign(y)]).toEqual([corner.x, corner.y])
    }
  })

  it('closes the angle on its short side, inside the arrow', () => {
    expect(wedgePath(350, 10)).toContain(' 0 0 1 ')
    expect(wedgePath(10, 350)).toContain(' 0 0 0 ')
    expect(wedgePath(0, 90).replaceAll('-0.00', '0.00')).toBe(
      `M0 0L0.00 -${MAP.wedgeRadius}.00A${MAP.wedgeRadius} ${MAP.wedgeRadius} 0 0 1 ${MAP.wedgeRadius}.00 0.00Z`,
    )
    expect(toVector({ bearing: 90, length: 1 }).x).toBeCloseTo(1)
    for (const { arrow } of [...MAP_ARTICLES, ...MAP_QUESTIONS])
      expect(arrow.length * MAP.reach).toBeGreaterThan(MAP.wedgeRadius)
  })
})

describe.each(LOCALES)('the view in %s', (locale) => {
  const states: [string, MapState][] = MAP_QUESTIONS.flatMap(({ id }) => {
    const byMeaning = chooseQuestion(startMap(), id)
    return [
      [`${id} by meaning`, byMeaning],
      [`${id} by words`, chooseMode(byMeaning, 'words')],
      [`${id} turned`, moveArrow(byMeaning, { bearing: 90, length: 1 })],
    ]
  })

  it.each(states)('fills every slot: %s', (_, state) => {
    expect(JSON.stringify(viewMap(state, NEIGHBORS, locale))).not.toMatch(
      /\{\w+\}|undefined|NaN/,
    )
  })

  it('lights up the articles it lists, in order', () => {
    const view = viewMap(startMap(), NEIGHBORS, locale)
    expect(view.lit).toEqual([8, 7, 9])
    expect(view.results.rows.map(({ number }) => number)).toEqual(view.lit)
    expect(view.results.rows[0]?.measures).toEqual(['10°', '0.98'])
  })

  it.each([2, 3, 4, 5])('lists the %i nearest articles', (neighbors) => {
    const { results } = viewMap(startMap(), neighbors, locale)
    expect(results.rows).toHaveLength(neighbors)
  })

  it('says that cosine similarity ignores the length', () => {
    const shorter = moveArrow(startMap(), {
      ...startMap().arrow,
      length: 0.5,
    })
    const view = viewMap(shorter, NEIGHBORS, locale)
    expect(view.reading).toBe(EMBEDDING_MAP_TEXT.readLength[locale])
    expect(view.results).toEqual(viewMap(startMap(), NEIGHBORS, locale).results)
  })

  it('names both topics when the challenge is met', () => {
    const view = viewMap(
      solveMap(moveArrow(startMap(), { bearing: 90, length: 1 })),
      NEIGHBORS,
      locale,
    )
    for (const text of [view.reading, view.goal])
      for (const topic of ['shipping', 'refunds'] as const)
        expect(text).toContain(MAP_TOPICS[topic].name[locale])
  })

  it('keeps the same reading while the nearest article stays the same', () => {
    const turn = (bearing: number) =>
      viewMap(moveArrow(startMap(), { bearing, length: 1 }), NEIGHBORS, locale)
        .reading
    expect(turn(134)).toBe(turn(141))
    expect(turn(134)).not.toBe(turn(154))
  })

  it('explains each way that searching by words can go', () => {
    const read = (id: string): string =>
      viewMap(
        chooseMode(chooseQuestion(startMap(), id), 'words'),
        NEIGHBORS,
        locale,
      ).reading
    const opening = (text: { es: string; en: string }): string =>
      text[locale].split('{')[0] ?? ''
    expect(read('money-back')).toContain(
      opening(EMBEDDING_MAP_TEXT.readNoWords),
    )
    expect(read('arrival')).toContain(
      opening(EMBEDDING_MAP_TEXT.readOtherTopic),
    )
    expect(read('bitter')).toContain(opening(EMBEDDING_MAP_TEXT.readSameTopic))
    expect(read('password')).toContain(
      opening(EMBEDDING_MAP_TEXT.readSameArticle),
    )
  })

  it('draws no angle and no measure of meaning when searching by words', () => {
    const view = viewMap(chooseMode(startMap(), 'words'), NEIGHBORS, locale)
    expect(view.nearest).toBeNull()
    expect(view.lit).toEqual([])
    expect(view.results.rows).toEqual([])
    expect(view.picture).toContain(EMBEDDING_MAP_TEXT.pictureDark[locale])
  })

  it('says in the text alternative what the drawing shows now', () => {
    const { picture } = viewMap(startMap(), NEIGHBORS, locale)
    for (const part of ['12', '128°', '10°', '8, 7'])
      expect(picture).toContain(part)
  })
})

it('always lists the two articles its goal is about', () => {
  const accepts = (neighbors: number): boolean =>
    EmbeddingMapSpecSchema.safeParse({ id: 'embedding-map', neighbors }).success
  expect([1, 2, 5, 6].map(accepts)).toEqual([false, true, true, false])
})

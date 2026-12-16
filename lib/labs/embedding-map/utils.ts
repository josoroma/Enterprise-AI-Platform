import { formatList, formatNumber } from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  EMBEDDING_MAP_TEXT,
  KEY_STEPS,
  MAP,
  MAP_ARTICLES,
  MAP_QUESTIONS,
  MAP_TOPICS,
  MIN_LENGTH,
  STOP_WORDS,
  TOPIC_ORDER,
} from '@/lib/labs/embedding-map/constants'
import type {
  Arrow,
  MapArticle,
  MapBox,
  MapResults,
  MapState,
  MapTopic,
  MapView,
  MeaningMatch,
  MeaningRanking,
  SearchMode,
  TopicPair,
  Vector,
  WordMatch,
} from '@/lib/labs/embedding-map/types'

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180

const toDegrees = (radians: number): number => (radians * 180) / Math.PI

/** Any angle as a direction from 0 up to, but not including, 360. */
export const normalizeBearing = (degrees: number): number =>
  ((degrees % 360) + 360) % 360

/** Keeps an arrow inside the map and long enough to point somewhere. */
const limitArrow = ({ bearing, length }: Arrow): Arrow => ({
  bearing: normalizeBearing(bearing),
  length: Math.min(1, Math.max(MIN_LENGTH, length)),
})

export const isSameArrow = (a: Arrow, b: Arrow): boolean =>
  a.bearing === b.bearing && a.length === b.length

/** The shortest turn between two directions, positive when clockwise. */
export const turnBetween = (from: number, to: number): number =>
  normalizeBearing(to - from + 180) - 180

export const toVector = ({ bearing, length }: Arrow): Vector => ({
  x: length * Math.sin(toRadians(bearing)),
  y: length * Math.cos(toRadians(bearing)),
})

/** 1 for the same direction, 0 for a right angle, -1 for opposite ones. */
export const cosineSimilarity = (a: Vector, b: Vector): number => {
  const lengths = Math.hypot(a.x, a.y) * Math.hypot(b.x, b.y)
  return lengths === 0 ? 0 : (a.x * b.x + a.y * b.y) / lengths
}

/** Articles from the most to the least similar to an arrow. */
export const rankByMeaning = (arrow: Arrow): MeaningRanking => {
  const match = (article: MapArticle): MeaningMatch => ({
    article,
    angle: Math.abs(turnBetween(arrow.bearing, article.arrow.bearing)),
    similarity: cosineSimilarity(toVector(arrow), toVector(article.arrow)),
  })
  const [first, second, ...others] = MAP_ARTICLES
  const matches: MeaningRanking = [
    match(first),
    match(second),
    ...others.map(match),
  ]
  return matches.sort((a, b) => b.similarity - a.similarity)
}

/** The different words of a text, in lower case and without stop words. */
export const contentWords = (text: string, locale: Locale): string[] => [
  ...new Set(
    text
      .normalize('NFC')
      .toLocaleLowerCase(locale)
      .split(/[^\p{L}\p{N}]+/u)
      .filter((word) => word !== '' && !STOP_WORDS[locale].includes(word)),
  ),
]

export const sharedWords = (a: string, b: string, locale: Locale): string[] => {
  const others = new Set(contentWords(b, locale))
  return contentWords(a, locale).filter((word) => others.has(word))
}

/** Articles whose title shares words with a text, most shared words first. */
export const rankByWords = (text: string, locale: Locale): WordMatch[] =>
  MAP_ARTICLES.map((article) => ({
    article,
    words: sharedWords(text, pick(article.title, locale), locale),
  }))
    .filter((match) => match.words.length > 0)
    .sort((a, b) => b.words.length - a.words.length)

/** The topics of the two nearest articles, when they are different ones. */
export const topicsBetween = (arrow: Arrow): TopicPair | null => {
  const [{ article: first }, { article: second }] = rankByMeaning(arrow)
  if (first.topic === second.topic) return null
  return first.number < second.number
    ? [first.topic, second.topic]
    : [second.topic, first.topic]
}

export const startMap = (): MapState => ({
  mode: 'meaning',
  question: MAP_QUESTIONS[0],
  arrow: MAP_QUESTIONS[0].arrow,
  moved: false,
  lastChange: 'question',
  solved: null,
})

export const chooseQuestion = (state: MapState, id: string): MapState => {
  const question =
    MAP_QUESTIONS.find((item) => item.id === id) ?? state.question
  return {
    ...state,
    question,
    arrow: question.arrow,
    moved: false,
    lastChange: 'question',
  }
}

/** Searching by words needs a text, so the arrow goes back to its question. */
export const chooseMode = (state: MapState, mode: SearchMode): MapState => ({
  ...chooseQuestion(state, state.question.id),
  mode,
})

/**
 * Turns or stretches the arrow. `from` is where the gesture began, so one long
 * drag is described as a whole and not frame by frame.
 */
export const moveArrow = (
  state: MapState,
  target: Arrow,
  from: Arrow = state.arrow,
): MapState => {
  const arrow = limitArrow(target)
  if (isSameArrow(arrow, state.arrow)) return state
  const turned = Math.abs(turnBetween(from.bearing, arrow.bearing)) >= 0.5
  return {
    ...state,
    arrow,
    moved: true,
    lastChange: turned ? 'direction' : 'length',
  }
}

/** Meets the challenge if the arrow stands between two topics. Once is enough. */
export const solveMap = (state: MapState): MapState => {
  const solved = state.solved ?? topicsBetween(state.arrow)
  return solved === state.solved ? state : { ...state, solved }
}

/**
 * What a key does to the arrow: left and right turn it, up and down change its
 * length, and Home and End go to the first and last direction. Null for the keys
 * that belong to the page.
 */
export const turnByKey = (
  { bearing, length }: Arrow,
  key: string,
  isBigStep: boolean,
): Arrow | null => {
  const turn = (degrees: number): Arrow => ({
    bearing: Math.round(bearing) + degrees,
    length,
  })
  const stretch = (share: number): Arrow => ({
    bearing,
    length: Math.round((length + share) * 100) / 100,
  })
  const step = isBigStep ? KEY_STEPS.bigTurn : KEY_STEPS.turn
  switch (key) {
    case 'ArrowRight':
      return turn(step)
    case 'ArrowLeft':
      return turn(-step)
    case 'PageUp':
      return turn(KEY_STEPS.bigTurn)
    case 'PageDown':
      return turn(-KEY_STEPS.bigTurn)
    case 'ArrowUp':
      return stretch(KEY_STEPS.length)
    case 'ArrowDown':
      return stretch(-KEY_STEPS.length)
    case 'Home':
      return { bearing: 0, length }
    case 'End':
      return { bearing: 359, length }
    default:
      return null
  }
}

/** An arrow part of the way between two others, along the shorter turn. */
export const arrowBetween = (from: Arrow, to: Arrow, share: number): Arrow => ({
  bearing: normalizeBearing(
    from.bearing + turnBetween(from.bearing, to.bearing) * share,
  ),
  length: from.length + (to.length - from.length) * share,
})

/**
 * Where an arrow ends in the drawing. Rounded, because the last digits of a
 * sine differ between the engine that builds the page and the reader's.
 */
export const placeArrow = (arrow: Arrow): Vector => {
  const { x, y } = toVector(arrow)
  return {
    x: Math.round(x * MAP.reach * 100) / 100,
    y: Math.round(-y * MAP.reach * 100) / 100,
  }
}

/** The baseline of a topic's name, in its corner of the drawing. */
export const placeTopic = (
  topic: MapTopic,
): Vector & { anchor: 'start' | 'end' } => {
  const { corner } = MAP_TOPICS[topic]
  const edge = MAP.half - MAP.labelInset
  return {
    x: corner.x * edge,
    y: corner.y === -1 ? MAP.fontSize - edge : edge - MAP.fontSize * 0.3,
    anchor: corner.x === -1 ? 'start' : 'end',
  }
}

/** The arrow that ends under a pointer. At the very center it keeps `current`. */
export const arrowAt = (
  pointer: Vector,
  box: MapBox,
  current: Arrow,
): Arrow => {
  const toUnits = (2 * MAP.half) / box.width
  const x = (pointer.x - box.left - box.width / 2) * toUnits
  const y = (pointer.y - box.top - box.height / 2) * toUnits
  const distance = Math.hypot(x, y)
  return limitArrow({
    bearing: distance === 0 ? current.bearing : toDegrees(Math.atan2(x, -y)),
    length: distance / MAP.reach,
  })
}

/** A slice from the center that closes on the shorter turn between two. */
export const wedgePath = (from: number, to: number): string => {
  const radius = MAP.wedgeRadius
  const corner = (bearing: number): string => {
    const { x, y } = toVector({ bearing, length: radius })
    return `${x.toFixed(2)} ${(-y).toFixed(2)}`
  }
  const sweep = turnBetween(from, to) >= 0 ? 1 : 0
  return `M0 0L${corner(from)}A${radius} ${radius} 0 0 ${sweep} ${corner(to)}Z`
}

/** Whole degrees, so 359.7 reads as 0° and not 360°. */
export const formatBearing = (bearing: number): string =>
  `${Math.round(bearing) % 360}°`

/** Two decimals, with no minus sign on zero. */
export const formatSimilarity = (value: number, locale: Locale): string =>
  formatNumber(Math.round(value * 100) / 100 || 0, locale, 2)

const quoteWords = (words: string[], locale: Locale): string =>
  formatList(
    words.map((word) =>
      fillText(pick(EMBEDDING_MAP_TEXT.quoted, locale), { word }),
    ),
    locale,
  )

const topicName = (topic: MapTopic, locale: Locale): string =>
  pick(MAP_TOPICS[topic].name, locale)

/** A text in one language, with its slots filled. */
const write = (
  text: Localized,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(pick(text, locale), values)

const readMeaning = (
  state: MapState,
  nearest: MeaningMatch,
  locale: Locale,
): string => {
  const title = pick(nearest.article.title, locale)
  const topic = topicName(nearest.article.topic, locale)
  const between = topicsBetween(state.arrow)

  if (state.lastChange === 'length')
    return write(EMBEDDING_MAP_TEXT.readLength, locale)
  if (between)
    return write(EMBEDDING_MAP_TEXT.readBetween, locale, {
      first: topicName(between[0], locale),
      second: topicName(between[1], locale),
    })
  if (state.lastChange === 'direction')
    return write(EMBEDDING_MAP_TEXT.readDirection, locale, { title, topic })

  const words = sharedWords(pick(state.question.text, locale), title, locale)
  return words.length === 0
    ? write(EMBEDDING_MAP_TEXT.readQuestion, locale, { title, topic })
    : write(EMBEDDING_MAP_TEXT.readQuestionShared, locale, {
        title,
        topic,
        words: quoteWords(words, locale),
      })
}

/** What to say under the map: how to move the arrow, or what came of it. */
const hintOf = ({ mode, solved }: MapState) => {
  if (mode === 'words') return 'wordsHint'
  return solved ? 'solvedHint' : 'meaningHint'
}

const readWords = (
  { question }: MapState,
  first: WordMatch | undefined,
  nearest: MeaningMatch,
  locale: Locale,
): string => {
  const meaning = pick(nearest.article.title, locale)
  if (!first) return write(EMBEDDING_MAP_TEXT.readNoWords, locale, { meaning })

  const text =
    first.article.number === nearest.article.number
      ? EMBEDDING_MAP_TEXT.readSameArticle
      : first.article.topic === question.topic
        ? EMBEDDING_MAP_TEXT.readSameTopic
        : EMBEDDING_MAP_TEXT.readOtherTopic
  return write(text, locale, {
    meaning,
    topic: topicName(question.topic, locale),
    title: pick(first.article.title, locale),
    found: topicName(first.article.topic, locale),
    words: quoteWords(first.words, locale),
  })
}

const describePicture = (
  state: MapState,
  nearest: MeaningMatch,
  lit: number[],
  locale: Locale,
): string => {
  const groups = TOPIC_ORDER.map((topic) => {
    const numbers = MAP_ARTICLES.filter((item) => item.topic === topic).map(
      ({ number }) => number,
    )
    return write(EMBEDDING_MAP_TEXT.pictureGroup, locale, {
      topic: topicName(topic, locale),
      from: Math.min(...numbers),
      to: Math.max(...numbers),
    })
  })
  return [
    write(EMBEDDING_MAP_TEXT.picture, locale, {
      count: MAP_ARTICLES.length,
      groups: formatList(groups, locale),
    }),
    state.mode === 'meaning'
      ? write(EMBEDDING_MAP_TEXT.pictureArrow, locale, {
          bearing: formatBearing(state.arrow.bearing),
          angle: formatBearing(nearest.angle),
          number: nearest.article.number,
        })
      : write(EMBEDDING_MAP_TEXT.pictureStill, locale),
    lit.length > 0
      ? write(EMBEDDING_MAP_TEXT.pictureLit, locale, {
          numbers: formatList(lit.map(String), locale),
        })
      : write(EMBEDDING_MAP_TEXT.pictureDark, locale),
  ].join(' ')
}

const meaningResults = (
  matches: MeaningMatch[],
  locale: Locale,
): MapResults => ({
  title: write(EMBEDDING_MAP_TEXT.nearest, locale, { count: matches.length }),
  columns: [
    pick(EMBEDDING_MAP_TEXT.angle, locale),
    pick(EMBEDDING_MAP_TEXT.similarity, locale),
  ],
  rows: matches.map(({ article, angle, similarity }) => ({
    number: article.number,
    title: pick(article.title, locale),
    topic: topicName(article.topic, locale),
    measures: [formatBearing(angle), formatSimilarity(similarity, locale)],
  })),
})

const wordResults = (matches: WordMatch[], locale: Locale): MapResults => ({
  title: pick(EMBEDDING_MAP_TEXT.wordResults, locale),
  columns: [pick(EMBEDDING_MAP_TEXT.sharedWords, locale)],
  rows: matches.map(({ article, words }) => ({
    number: article.number,
    title: pick(article.title, locale),
    topic: topicName(article.topic, locale),
    measures: [words.join(', ')],
  })),
})

/** Everything the lab shows for a state, in one language. */
export const viewMap = (
  state: MapState,
  neighbors: number,
  locale: Locale,
): MapView => {
  const isMeaning = state.mode === 'meaning'
  const byMeaning = rankByMeaning(state.arrow)
  const byWords = rankByWords(pick(state.question.text, locale), locale)
  const [nearest] = byMeaning
  const results = isMeaning
    ? meaningResults(byMeaning.slice(0, neighbors), locale)
    : wordResults(byWords.slice(0, neighbors), locale)
  const lit = results.rows.map(({ number }) => number)

  const measures = new Map(
    isMeaning
      ? byMeaning.map(({ article, similarity }) => [
          article.number,
          formatSimilarity(similarity, locale),
        ])
      : byWords.map(({ article, words }) => [article.number, words.join(', ')]),
  )
  const topics = TOPIC_ORDER.map((id) => {
    const articles = MAP_ARTICLES.filter(({ topic }) => topic === id).map(
      ({ number, title }) => ({
        number,
        title: pick(title, locale),
        measure:
          measures.get(number) ?? pick(EMBEDDING_MAP_TEXT.noWords, locale),
        lit: lit.includes(number),
      }),
    )
    return {
      id,
      name: topicName(id, locale),
      lit: articles.some((article) => article.lit),
      articles,
    }
  })

  return {
    lit,
    nearest: isMeaning ? nearest.article.arrow : null,
    results,
    topics,
    topicsTitle: write(EMBEDDING_MAP_TEXT.allArticles, locale, {
      count: MAP_ARTICLES.length,
    }),
    measure: pick(
      isMeaning
        ? EMBEDDING_MAP_TEXT.similarity
        : EMBEDDING_MAP_TEXT.sharedWords,
      locale,
    ),
    picture: describePicture(state, nearest, lit, locale),
    hint: pick(EMBEDDING_MAP_TEXT[hintOf(state)], locale),
    reading: isMeaning
      ? readMeaning(state, nearest, locale)
      : readWords(state, byWords[0], nearest, locale),
    goal: state.solved
      ? write(EMBEDDING_MAP_TEXT.goalMet, locale, {
          first: topicName(state.solved[0], locale),
          second: topicName(state.solved[1], locale),
        })
      : pick(EMBEDDING_MAP_TEXT.goal, locale),
  }
}

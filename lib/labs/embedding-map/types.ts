import type { Localized } from '@/lib/i18n/types'

export type Vector = { x: number; y: number }

/** Direction in degrees, clockwise from the top, and length from 0 to 1. */
export type Arrow = { bearing: number; length: number }

export type MapTopic = 'brewing' | 'shipping' | 'refunds' | 'account'

export type MapArticle = {
  /** Shown in the drawing, where a title does not fit. */
  number: number
  topic: MapTopic
  title: Localized
  arrow: Arrow
}

export type MapQuestion = {
  id: string
  topic: MapTopic
  text: Localized
  arrow: Arrow
}

export type SearchMode = 'meaning' | 'words'

export type MeaningMatch = {
  article: MapArticle
  angle: number
  similarity: number
}

/** Most similar first. The map always has at least two articles. */
export type MeaningRanking = [MeaningMatch, MeaningMatch, ...MeaningMatch[]]

export type WordMatch = { article: MapArticle; words: string[] }

/** Two topics, in the order the map lists them. */
export type TopicPair = [MapTopic, MapTopic]

export type MapState = {
  mode: SearchMode
  question: MapQuestion
  arrow: Arrow
  /** The reader turned the arrow, so it no longer stands for the question. */
  moved: boolean
  lastChange: 'question' | 'direction' | 'length'
  /** The topics the arrow stood between when the challenge was met. */
  solved: TopicPair | null
}

export type MapResults = {
  title: string
  /** Headings of the measures, after the article's own. */
  columns: string[]
  rows: { number: number; title: string; topic: string; measures: string[] }[]
}

export type MapTopicView = {
  id: MapTopic
  name: string
  lit: boolean
  articles: { number: number; title: string; measure: string; lit: boolean }[]
}

/** Everything the lab shows for a state, in one language. */
export type MapView = {
  /** Numbers of the articles in the results, in order. */
  lit: number[]
  /** The nearest article's direction, which the arc in the drawing closes on. */
  nearest: Arrow | null
  results: MapResults
  topics: MapTopicView[]
  topicsTitle: string
  /** Heading of each article's measure in the list of topics. */
  measure: string
  picture: string
  hint: string
  reading: string
  goal: string
}

/** The part of an element's box that turns a pointer into a place on the map. */
export type MapBox = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>

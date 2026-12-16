import type { Locale, Localized } from '@/lib/i18n/types'
import type {
  JourneyExample,
  JourneyLayout,
  JourneyStage,
} from '@/lib/labs/token-journey/types'

export const JOURNEY_STAGES = [
  'text',
  'tokens',
  'ids',
  'vectors',
  'model',
  'next',
  'longer',
] as const

/** The ids are invented: each real model has its own vocabulary. */
export const TOKEN_JOURNEY_EXAMPLES: Record<Locale, JourneyExample> = {
  es: {
    tokens: [
      { text: 'La', id: 318 },
      { text: ' libr', id: 5204 },
      { text: 'ería', id: 977 },
      { text: ' abre', id: 2846 },
      { text: ' sus', id: 641 },
    ],
    next: ' puertas',
  },
  en: {
    tokens: [
      { text: 'The', id: 279 },
      { text: ' book', id: 1836 },
      { text: 'store', id: 4570 },
      { text: ' opens', id: 3092 },
      { text: ' its', id: 588 },
    ],
    next: ' doors',
  },
}

/** The stages go from left to right, and the new token goes back to the text. */
export const WIDE_JOURNEY: JourneyLayout = {
  flow: 'right',
  width: 616,
  height: 290,
  textSize: 14,
  sentence: {
    start: { x: 2, y: 46 },
    size: 28,
    slot: { padding: 8, height: 40 },
  },
  labels: {
    text: { x: 2, y: 12, anchor: 'start' },
    tokens: { x: 33, y: 107, anchor: 'middle' },
    ids: { x: 130, y: 107, anchor: 'middle' },
    vectors: { x: 279, y: 107, anchor: 'middle' },
    model: { x: 467, y: 107, anchor: 'middle' },
    next: { x: 574, y: 244, anchor: 'middle', wrap: true },
  },
  lanes: { first: 137, pitch: 34 },
  intake: { from: { x: 33, y: 74 }, to: { x: 33, y: 94 } },
  tiles: { at: 33, width: 62, height: 26 },
  ids: { at: 130, reach: 24 },
  cells: { from: 195, pitch: 42, count: 4, width: 40, height: 26 },
  model: { from: 422, to: 512, bar: 8 },
  next: { at: 574, width: 80, height: 30 },
}

/** The stages go from top to bottom, for a phone. */
export const NARROW_JOURNEY: JourneyLayout = {
  flow: 'down',
  width: 328,
  height: 448,
  textSize: 13,
  sentence: {
    start: { x: 8, y: 37 },
    size: 17,
    slot: { padding: 5, height: 28 },
  },
  longer: {
    start: { x: 8, y: 431 },
    size: 17,
    slot: { padding: 5, height: 28 },
  },
  labels: {
    text: { x: 8, y: 12, anchor: 'start' },
    tokens: { x: 8, y: 87, anchor: 'start' },
    ids: { x: 8, y: 128, anchor: 'start', wrap: true },
    vectors: { x: 8, y: 183, anchor: 'start' },
    model: { x: 8, y: 293, anchor: 'start' },
    next: { x: 8, y: 366, anchor: 'start', wrap: true },
    longer: { x: 8, y: 406, anchor: 'start' },
  },
  lanes: { first: 97, pitch: 50 },
  intake: { from: { x: 197, y: 53 }, to: { x: 197, y: 69 } },
  tiles: { at: 87, width: 46, height: 26 },
  ids: { at: 128, reach: 10 },
  cells: { from: 149, pitch: 23, count: 3, width: 46, height: 21 },
  model: { from: 260, to: 326, bar: 6 },
  next: { at: 366, width: 68, height: 28 },
}

export const TOKEN_JOURNEY_TEXT = {
  stages: {
    text: { es: 'Texto', en: 'Text' },
    tokens: { es: 'Tokens', en: 'Tokens' },
    ids: { es: 'Números (ids)', en: 'Numbers (ids)' },
    vectors: { es: 'Vectores', en: 'Vectors' },
    model: { es: 'Modelo', en: 'Model' },
    next: { es: 'Siguiente token', en: 'Next token' },
    longer: { es: 'Texto, un token más largo', en: 'Text, one token longer' },
  },
  description: {
    es: 'El recorrido de un texto por un modelo. El texto es «La librería abre sus». Se divide en cinco tokens: «La», «libr», «ería», «abre» y «sus». Cada token se cambia por su número (id): 318, 5204, 977, 2846 y 641. Cada número se convierte en un vector, una lista de números positivos y negativos. El modelo recibe los cinco vectores y predice el siguiente token: «puertas». Ese token se suma al texto, que ahora dice «La librería abre sus puertas». Los números son inventados.',
    en: 'How a text moves through a model. The text is “The bookstore opens its”. It splits into five tokens: “The”, “book”, “store”, “opens” and “its”. Each token is swapped for its number (id): 279, 1836, 4570, 3092 and 588. Each number becomes a vector, a list of positive and negative numbers. The model takes the five vectors and predicts the next token: “doors”. That token joins the text, which now says “The bookstore opens its doors”. The numbers are invented.',
  },
} satisfies {
  stages: Record<JourneyStage, Localized>
  description: Localized
}

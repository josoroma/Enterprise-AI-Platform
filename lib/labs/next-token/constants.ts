import type { Localized } from '@/lib/i18n/types'
import type { NextTokenSpec } from '@/lib/labs/schema'

type ByMode = Record<NextTokenSpec['mode'], Localized>

/** Where `odds` opens: too low for the varied text and too high for the other. */
export const START_TEMPERATURE = 0.4

/** `repeat` has no dials, and this leaves the scores as they are. */
export const PLAIN_TEMPERATURE = 1

export const BATCH = 20

/**
 * The third batch repeats the first. With a new one each time, asking often
 * enough would meet the challenge by luck, without moving a dial.
 */
export const ROUNDS = 2

export const VARIED = 4

/** How far the limit goes past the longest text, in tokens. */
export const SPARE_TOKENS = 8

/** Dials have to rest this long, so passing over an aim does not meet it. */
export const REST_MS = 1000

/** In seconds, as Motion takes them. */
export const MOVE_SECONDS = 0.25
export const FALL_SECONDS = 0.35
export const FALL_GAP_SECONDS = 0.03
export const WRITE_GAP_SECONDS = 0.035

/**
 * A 375px page leaves about 310px for the narrow drawing, so a unit is a pixel.
 * The wide one takes over at 576px (`@xl`). `lane` is the room for three balls,
 * the most that pile up when the twenty answers are the same word. `ruler` is
 * where the line that says 100% goes, and the balls fall from `head`.
 */
export const STAIR_FRAMES = {
  narrow: {
    width: 310,
    inset: 8,
    ruler: 8.5,
    head: 20,
    foot: 2,
    label: 23,
    lane: 26,
    bar: 7,
    radius: 4.5,
    fontSize: 14,
    smallSize: 12.5,
  },
  wide: {
    width: 640,
    inset: 9,
    ruler: 9,
    head: 21,
    foot: 2,
    label: 24,
    lane: 24,
    bar: 8,
    radius: 5.5,
    fontSize: 14.5,
    smallSize: 13.5,
  },
} as const

/** The tiles line up with the text above them, which has more margin. */
export const TILE_FRAMES = {
  narrow: {
    width: 294,
    inset: 1,
    /** The width of one monospaced character. */
    column: 8.4,
    padding: 5.5,
    /** Between words, and between the pieces of one. */
    gap: 6,
    seam: 2.5,
    height: 30,
    pitch: 42,
    fontSize: 14,
    end: 18,
    spare: 8,
  },
  wide: {
    width: 640,
    inset: 1,
    column: 9,
    padding: 6.5,
    gap: 7,
    seam: 3,
    height: 34,
    pitch: 47,
    fontSize: 15,
    end: 20,
    spare: 9,
  },
} as const

export const NEXT_TOKEN_TEXT = {
  title: {
    repeat: { es: 'Lo que sigue', en: 'What comes next' },
    odds: { es: 'La palabra que sigue', en: 'The next word' },
    length: { es: 'Hasta dónde escribe', en: 'How far it writes' },
  },
  task: {
    repeat: {
      es: 'Pida lo mismo varias veces y mire si la respuesta cambia.',
      en: 'Ask for the same thing several times and see whether the answer changes.',
    },
    odds: {
      es: 'Pida 20 respuestas, mueva los controles y mire qué cambia.',
      en: 'Ask for 20 answers, move the dials and see what changes.',
    },
    length: {
      es: 'Mueva el límite de tokens y mire dónde se corta cada respuesta.',
      en: 'Move the token limit and see where each answer is cut off.',
    },
  },
  simulated: {
    repeat: {
      es: 'Los finales de la frase y sus posibilidades son inventados, y solo se muestran unos pocos. Un modelo real sortea un token a la vez, entre decenas de miles.',
      en: 'The endings of the sentence and their odds are invented, and only a few are shown. A real model draws one token at a time, out of tens of thousands.',
    },
    odds: {
      es: 'Las palabras y sus posibilidades son inventadas, y solo se muestran unas pocas. Un modelo real sortea entre decenas de miles de tokens, y ni siquiera con temperatura 0 es seguro que repita la respuesta. Aquí, cuando usted mueve un control, las bolitas caen en los mismos lugares, para que compare solo las\u00a0barras.',
      en: 'The words and their odds are invented, and only a few are shown. A real model draws from tens of thousands of tokens, and even at temperature 0 it may not repeat an answer. Here, when you move a dial, the balls fall in the same places, so you compare only the bars.',
    },
    length: {
      es: 'Los textos y su división en tokens son inventados, y aquí la respuesta es siempre la misma. Cada modelo divide el texto a su manera y puede escribir algo distinto cada vez.',
      en: 'The texts and the way they split into tokens are invented, and the answer here is always the same. Each model splits text in its own way and may write something different each time.',
    },
  },
  texts: { es: 'Qué se le pide al modelo', en: 'What the model is asked for' },
  once: { es: 'Pedir una vez', en: 'Ask once' },
  batch: { es: 'Pedir 20 veces', en: 'Ask 20 times' },
  noAnswer: { es: 'todavía sin respuesta', en: 'no answer yet' },
  temperature: { es: 'Temperatura', en: 'Temperature' },
  topP: { es: 'Top P', en: 'Top P' },
  topK: { es: 'Top K', en: 'Top K' },
  limit: { es: 'Máximo de tokens', en: 'Maximum tokens' },

  whole: { es: '100% de las posibilidades', en: '100% of the odds' },
  under: { es: 'menos del 1%', en: 'less than 1%' },
  over: { es: 'más del 99%', en: 'more than 99%' },
  removed: { es: 'no puede salir', en: 'can’t come out' },
  stairsLegend: {
    repeat: {
      es: 'El ancho de cada barra es la posibilidad de sus palabras. Cada bolita es una respuesta: cae al azar y la frase sigue con las palabras de su barra.',
      en: 'The width of each bar is the chance of its words. Each ball is an answer: it falls at random, and the sentence goes on with the words of its bar.',
    },
    odds: {
      es: 'El ancho de cada barra es la posibilidad de su palabra. Cada bolita es una respuesta: cae al azar y da la palabra de su barra.',
      en: 'The width of each bar is the chance of its word. Each ball is an answer: it falls at random and gives the word of its bar.',
    },
  },
  stairs: {
    es: 'Barras que juntas ocupan el 100%. {rows}.',
    en: 'Bars that fill 100% together. {rows}.',
  },
  stairsRow: { es: '{word}, {chance}', en: '{word}, {chance}' },
  stairsRowDrawn: {
    es: '{word}, {chance}, respuestas: {count}',
    en: '{word}, {chance}, answers: {count}',
  },
  countOf: { es: '{count} de {total}', en: '{count} of {total}' },

  repeatStart: {
    es: 'La frase puede seguir de {ways} formas. La más probable es {word}, con el {chance}. Pida una vez y mire cuál sale.',
    en: 'The sentence can go on in {ways} ways. The likeliest is {word}, at {chance}. Ask once and see which one comes out.',
  },
  repeatOne: {
    es: 'La frase siguió con {word}. Pida otra vez para ver si cambia.',
    en: 'The sentence went on with {word}. Ask again to see whether it changes.',
  },
  repeatSame: {
    es: 'Pidió lo mismo {count} veces y la frase siguió siempre con {word}.',
    en: 'You asked the same thing {count} times and the sentence always went on with {word}.',
  },
  repeatMany: {
    es: 'Pidió lo mismo {count} veces y la frase siguió de {different} formas distintas. La más probable salió {first} de {count} veces.',
    en: 'You asked the same thing {count} times and the sentence went on in {different} different ways. The likeliest one came out {first} times out of {count}.',
  },
  frozen: {
    es: 'Con temperatura 0, {word} se queda con todas las posibilidades.',
    en: 'At temperature 0, {word} takes all the odds.',
  },
  sure: {
    es: 'Con temperatura {temperature}, {word} se queda con casi todas las posibilidades.',
    en: 'At temperature {temperature}, {word} takes nearly all the odds.',
  },
  low: {
    es: 'Con temperatura {temperature}, {word} se queda con el {chance} de las posibilidades.',
    en: 'At temperature {temperature}, {word} takes {chance} of the odds.',
  },
  high: {
    es: 'Con temperatura {temperature}, {word} tiene el {chance} de las posibilidades, y las otras palabras se reparten el resto.',
    en: 'At temperature {temperature}, {word} has {chance} of the odds, and the other words share the rest.',
  },
  cutToOne: {
    es: '{dial} en {value} deja una sola palabra: {words}. Ninguna otra puede salir, aunque pida mil veces.',
    en: '{dial} at {value} leaves a single word: {words}. No other word can come out, even if you ask a thousand times.',
  },
  cutToSome: {
    es: '{dial} en {value} deja {count} palabras: {words}. Ninguna otra puede salir, aunque pida mil veces.',
    en: '{dial} at {value} leaves {count} words: {words}. No other word can come out, even if you ask a thousand times.',
  },
  drawnOne: { es: 'Salió {word}.', en: 'The answer was {word}.' },
  drawnSame: {
    es: 'Las {count} respuestas fueron {word}.',
    en: 'The {count} answers were the same: {word}.',
  },
  drawnMany: {
    es: 'En {count} respuestas salieron {different} palabras distintas.',
    en: 'The {count} answers gave {different} different words.',
  },

  aim: {
    es: 'En 20 respuestas, logre {aims}.',
    en: 'In 20 answers, get {aims}.',
  },
  aimLeft: {
    es: 'Listo: {done}. Ahora, también en 20 respuestas, logre {aims}.',
    en: 'Done: {done}. Now, also in 20 answers, get {aims}.',
  },
  varied: {
    es: 'al menos cuatro palabras distintas con {label}',
    en: 'at least four different words with {label}',
  },
  steady: {
    es: 'siempre la misma palabra con {label}',
    en: 'the same word every time with {label}',
  },
  aimHint: {
    es: 'Pista: empiece por la temperatura. Las bolitas caen en los mismos lugares, pero las barras cambian.',
    en: 'Hint: start with the temperature. The balls fall in the same places, but the bars change.',
  },
  aimWhy: {
    es: 'Para que salgan palabras distintas, las posibilidades tienen que repartirse entre varias. Para que salga siempre la misma, una sola tiene que quedarse con casi todas. Ninguna posición de los controles sirve para las dos tareas.',
    en: 'To get different words, the odds have to be spread over several. To get the same word every time, a single one has to take nearly all of them. No setting of the dials does both jobs.',
  },

  request: { es: 'Prompt:', en: 'Prompt:' },
  isCut: { es: 'Cortada en el token {at}', en: 'Cut at token {at}' },
  isWhole: { es: 'Completa en el token {at}', en: 'Complete at token {at}' },
  tilesLegend: {
    es: 'Cada cuadro es un token y la línea es el límite. Los cuadros punteados quedaron sin escribir, y los pequeños son tokens que sobraron.',
    en: 'Each box is a token and the line is the limit. The dashed boxes were never written, and the small ones are tokens left over.',
  },
  tilesCut: {
    es: 'La respuesta llega hasta aquí: {text}; quedó sin escribir: {missing}',
    en: 'The answer gets this far: {text}; never written: {missing}',
  },
  tilesWhole: {
    es: 'La respuesta completa: {text}; tokens que sobraron: {spare}',
    en: 'The whole answer: {text}; tokens left over: {spare}',
  },
  cutAll: {
    es: 'El límite cortó todas las respuestas en el token {limit}. El modelo no las resumió para que cupieran.',
    en: 'The limit cut every answer at token {limit}. The model didn’t shorten them to fit.',
  },
  cutOne: {
    es: 'En {label}, el límite cortó la respuesta en el token {limit}. El modelo no la resumió para que cupiera.',
    en: 'In {label}, the limit cut the answer at token {limit}. The model didn’t shorten it to fit.',
  },
  endedOne: {
    es: 'En {label}, la respuesta terminó sola en el token {at}.',
    en: 'In {label}, the answer ended on its own at token {at}.',
  },
  endedAll: {
    es: 'Las respuestas terminaron solas. Subir el límite no las alarga: solo sobran más tokens.',
    en: 'The answers ended on their own. Raising the limit doesn’t make them longer. It only leaves more tokens unused.',
  },
  limitGoal: {
    es: 'Encuentre el límite más bajo con el que la primera respuesta termina.',
    en: 'Find the lowest limit that lets the first answer finish.',
  },
  tooLow: {
    es: 'Con el límite en {limit}, la primera respuesta queda cortada. Busque el más bajo que la deje terminar.',
    en: 'With the limit at {limit}, the first answer is cut. Look for the lowest limit that lets it finish.',
  },
  tooHigh: {
    es: 'Con el límite en {limit}, la primera respuesta termina, pero también termina con uno más bajo.',
    en: 'With the limit at {limit}, the first answer finishes, but it also finishes with a lower one.',
  },
  limitWhy: {
    es: 'La primera respuesta ocupa {limit} tokens, así que con uno menos queda cortada. Si la quiere más breve, pídala más breve, como en el otro prompt: el límite solo corta.',
    en: 'The first answer takes {limit} tokens, so with one fewer it is cut. If you want it shorter, ask for a shorter one, as the other prompt does: the limit only cuts.',
  },
} satisfies Record<string, Localized | Partial<ByMode>>

import type { Locale, Localized } from '@/lib/i18n/types'
import type {
  MapArticle,
  MapQuestion,
  MapTopic,
} from '@/lib/labs/embedding-map/types'

/**
 * The drawing is a square centered on the origin. Sizes are for the narrowest
 * screen, where 13 units are a little over 12px. Wider ones only shrink them.
 */
export const MAP = {
  half: 160,
  reach: 130,
  dotRadius: 12,
  tipRadius: 14,
  wedgeRadius: 62,
  fontSize: 13,
  labelInset: 4,
} as const

/** A shorter arrow would have no direction a reader could see or hold. */
export const MIN_LENGTH = 0.35

/** How long the arrow takes to swing to a question. */
export const SWING_SECONDS = 0.6

/** How long the arrow has to stay put for the challenge to count as met. */
export const REST_MS = 600

export const KEY_STEPS = { turn: 5, bigTurn: 15, length: 0.05 } as const

/** Clockwise from the top left, like the article numbers. */
export const TOPIC_ORDER: readonly MapTopic[] = [
  'brewing',
  'shipping',
  'refunds',
  'account',
]

/** Each topic's name, and the corner of the drawing that holds it. */
export const MAP_TOPICS: Record<
  MapTopic,
  { name: Localized; corner: { x: -1 | 1; y: -1 | 1 } }
> = {
  brewing: {
    name: { es: 'Preparación', en: 'Brewing' },
    corner: { x: -1, y: -1 },
  },
  shipping: {
    name: { es: 'Envíos', en: 'Shipping' },
    corner: { x: 1, y: -1 },
  },
  refunds: {
    name: { es: 'Reembolsos', en: 'Refunds' },
    corner: { x: 1, y: 1 },
  },
  account: {
    name: { es: 'Cuenta', en: 'Account' },
    corner: { x: -1, y: 1 },
  },
}

/**
 * The lab ranks by angle, and a reader also sees the gap between circles. These
 * places make both agree for every question on the list.
 */
export const MAP_ARTICLES: [MapArticle, MapArticle, ...MapArticle[]] = [
  {
    number: 1,
    topic: 'brewing',
    title: { es: 'Elegir la molienda', en: 'Choose a grind size' },
    arrow: { bearing: 297, length: 0.76 },
  },
  {
    number: 2,
    topic: 'brewing',
    title: {
      es: 'Cuánto café usar por taza',
      en: 'How much coffee to use per cup',
    },
    arrow: { bearing: 321, length: 0.66 },
  },
  {
    number: 3,
    topic: 'brewing',
    title: {
      es: 'Preparar café en prensa francesa',
      en: 'Make coffee in a French press',
    },
    arrow: { bearing: 336, length: 0.9 },
  },
  {
    number: 4,
    topic: 'shipping',
    title: { es: 'Rastrear un pedido', en: 'Track an order' },
    arrow: { bearing: 24, length: 0.82 },
  },
  {
    number: 5,
    topic: 'shipping',
    title: {
      es: 'Plazos y costos de entrega',
      en: 'Delivery times and costs',
    },
    arrow: { bearing: 43, length: 0.72 },
  },
  {
    number: 6,
    topic: 'shipping',
    title: {
      es: 'Cambiar la dirección de entrega',
      en: 'Change the delivery address',
    },
    arrow: { bearing: 72, length: 0.88 },
  },
  {
    number: 7,
    topic: 'refunds',
    title: { es: 'Devolver café sin abrir', en: 'Return unopened coffee' },
    arrow: { bearing: 113, length: 0.72 },
  },
  {
    number: 8,
    topic: 'refunds',
    title: { es: 'Pedir un reembolso', en: 'Request a refund' },
    arrow: { bearing: 138, length: 0.74 },
  },
  {
    number: 9,
    topic: 'refunds',
    title: { es: 'Reclamar un cobro doble', en: 'Dispute a double charge' },
    arrow: { bearing: 157, length: 0.92 },
  },
  {
    number: 10,
    topic: 'account',
    title: { es: 'Cambiar la contraseña', en: 'Change your password' },
    arrow: { bearing: 204, length: 0.8 },
  },
  {
    number: 11,
    topic: 'account',
    title: {
      es: 'Actualizar el correo electrónico',
      en: 'Update your email address',
    },
    arrow: { bearing: 224, length: 0.86 },
  },
  {
    number: 12,
    topic: 'account',
    title: { es: 'Eliminar la cuenta', en: 'Delete your account' },
    arrow: { bearing: 247, length: 0.7 },
  },
]

/** The lab opens on the first one. */
export const MAP_QUESTIONS: [MapQuestion, ...MapQuestion[]] = [
  {
    id: 'money-back',
    topic: 'refunds',
    text: { es: '¿Me devuelven mi dinero?', en: 'Can I get my money back?' },
    arrow: { bearing: 128, length: 1 },
  },
  {
    id: 'arrival',
    topic: 'shipping',
    text: { es: '¿Cuándo llega mi café?', en: 'When will my coffee arrive?' },
    arrow: { bearing: 52, length: 0.96 },
  },
  {
    id: 'bitter',
    topic: 'brewing',
    text: {
      es: '¿Por qué mi café sale amargo?',
      en: 'Why is my coffee bitter?',
    },
    arrow: { bearing: 306, length: 1 },
  },
  {
    id: 'password',
    topic: 'account',
    text: {
      es: 'Quiero cambiar mi contraseña',
      en: 'I want to change my password',
    },
    arrow: { bearing: 212, length: 0.56 },
  },
]

/** Words too common to say what a text is about. */
export const STOP_WORDS: Record<Locale, readonly string[]> = {
  es: [
    'a',
    'al',
    'con',
    'cuándo',
    'cuánto',
    'de',
    'del',
    'el',
    'en',
    'la',
    'las',
    'los',
    'me',
    'mi',
    'para',
    'por',
    'qué',
    'sin',
    'su',
    'un',
    'una',
    'y',
  ],
  en: [
    'a',
    'an',
    'and',
    'can',
    'how',
    'i',
    'in',
    'is',
    'my',
    'of',
    'per',
    'the',
    'to',
    'when',
    'why',
    'will',
    'your',
  ],
}

export const EMBEDDING_MAP_TEXT = {
  title: { es: 'Un mapa de significados', en: 'A map of meaning' },
  task: {
    es: 'Elija una pregunta o arrastre la punta de la flecha, y mire qué artículos de ayuda de una tienda de café en línea apuntan casi hacia el mismo lado.',
    en: 'Pick a question or drag the tip of the arrow, and watch which help articles from an online coffee shop point almost the same way.',
  },
  simulated: {
    es: 'Para poder dibujarlos, pusimos las preguntas y los artículos a mano en 2 dimensiones, así que las similitudes también son inventadas. Un modelo de embeddings real da a cada texto cientos o miles de números, y los aprende de los datos. Con tantos números, dos temas distintos no tienen por qué apuntar en direcciones opuestas. En este mapa algunos sí lo hacen, y por eso su similitud es negativa. La búsqueda por palabras también está simplificada: solo cuenta palabras idénticas en los títulos y se salta las muy comunes, como «por».',
    en: 'To be able to draw them, we placed the questions and the articles by hand in 2 dimensions, so the similarities are invented too. A real embedding model gives each text hundreds or thousands of numbers, and learns them from data. With that many numbers, two different topics do not have to point in opposite directions. On this map some of them do, and that is why their similarity is negative. Searching by words is simplified too: it only counts identical words in the titles, and it skips very common ones, such as “to”.',
  },
  questions: { es: 'La pregunta del cliente', en: 'The customer’s question' },
  mode: { es: 'Buscar', en: 'Search' },
  meaning: { es: 'Por significado', en: 'By meaning' },
  words: { es: 'Por palabras', en: 'By words' },
  direction: { es: 'Dirección de la flecha', en: 'Arrow direction' },
  length: { es: 'Largo de la flecha', en: 'Arrow length' },
  tip: { es: 'Punta de la flecha', en: 'Arrow tip' },
  tipRole: {
    es: 'control de dirección y largo',
    en: 'direction and length control',
  },
  tipValue: {
    es: 'Dirección {bearing}, largo {length}',
    en: 'Direction {bearing}, length {length}',
  },
  meaningHint: {
    es: 'Arrastre la punta, toque el mapa o use las teclas de flecha.',
    en: 'Drag the tip, tap the map or use the arrow keys.',
  },
  /** On a phone the challenge is out of sight while the reader uses the map. */
  solvedHint: {
    es: 'Reto logrado. Más abajo se explica por qué.',
    en: 'Challenge complete. The reason is further down.',
  },
  wordsHint: {
    es: 'Aquí la flecha no cuenta, solo las palabras de la pregunta.',
    en: 'The arrow doesn’t count here. Only the words in the question do.',
  },
  article: { es: 'Artículo', en: 'Article' },
  angle: { es: 'Ángulo', en: 'Angle' },
  similarity: { es: 'Similitud', en: 'Similarity' },
  sharedWords: { es: 'Palabras en común', en: 'Words in common' },
  nearest: {
    es: 'Los {count} artículos más cercanos',
    en: 'The {count} nearest articles',
  },
  wordResults: {
    es: 'Artículos con palabras de la pregunta',
    en: 'Articles with words from the question',
  },
  noResults: {
    es: 'Ningún título tiene palabras en común con la pregunta.',
    en: 'No title has a word in common with the question.',
  },
  allArticles: {
    es: 'Ver la lista de los {count} artículos',
    en: 'See the list of all {count} articles',
  },
  noWords: { es: 'ninguna', en: 'none' },
  goal: {
    es: 'Coloque la flecha donde los dos artículos más cercanos sean de temas distintos.',
    en: 'Point the arrow where the two nearest articles are about different topics.',
  },
  goalMet: {
    es: 'Su flecha quedó entre {first} y {second}. Forma sus dos ángulos más pequeños con un artículo de cada tema, y por eso esos dos artículos salieron primero.',
    en: 'Your arrow stopped between {first} and {second}. It makes its two smallest angles with one article from each topic, and that is why those two are the nearest.',
  },
  readQuestion: {
    es: 'La flecha de la pregunta apunta hacia {topic}. El artículo más cercano es «{title}», aunque los dos textos no comparten ninguna palabra.',
    en: 'The question’s arrow points toward {topic}. The nearest article is “{title}”, even though the two texts share no words.',
  },
  readQuestionShared: {
    es: 'La flecha de la pregunta apunta hacia {topic}. El artículo más cercano es «{title}», y los dos textos comparten {words}.',
    en: 'The question’s arrow points toward {topic}. The nearest article is “{title}”, and the two texts share {words}.',
  },
  readDirection: {
    es: 'Al girar la flecha cambia su ángulo con todos los artículos. Ahora el más cercano es «{title}», de {topic}.',
    en: 'Turning the arrow changes its angle with every article. The nearest one is now “{title}”, in {topic}.',
  },
  readLength: {
    es: 'La flecha cambió de largo y las similitudes siguen iguales, porque la similitud coseno solo mide la dirección.',
    en: 'The arrow changed length and the similarities stayed the same, because cosine similarity measures direction only.',
  },
  readBetween: {
    es: 'La flecha está entre {first} y {second}, y los dos artículos más cercanos son uno de cada tema. Una pregunta que habla de dos temas a la vez trae resultados mezclados.',
    en: 'The arrow is between {first} and {second}, and each topic has one of the two nearest articles. A question about two topics at once brings back mixed results.',
  },
  readNoWords: {
    es: 'Ningún título comparte palabras con la pregunta, así que esta búsqueda no encuentra nada. Por significado, el primero es «{meaning}».',
    en: 'No title shares a word with the question, so this search finds nothing. By meaning, the first one is “{meaning}”.',
  },
  readOtherTopic: {
    es: 'La pregunta es sobre {topic}, pero la palabra {words} lleva primero a «{title}», un artículo de {found}. Por significado, el primero es «{meaning}».',
    en: 'The question is about {topic}, but the word {words} leads first to “{title}”, an article in {found}. By meaning, the first one is “{meaning}”.',
  },
  readSameTopic: {
    es: 'La palabra {words} lleva primero a «{title}», que es del tema correcto. Por significado hay un artículo más cercano: «{meaning}».',
    en: 'The word {words} leads first to “{title}”, which is in the right topic. By meaning, another article is nearer: “{meaning}”.',
  },
  readSameArticle: {
    es: 'La pregunta y «{title}» comparten {words}, así que aquí las palabras y el significado eligen el mismo artículo.',
    en: 'The question and “{title}” share {words}, so here words and meaning pick the same article.',
  },
  quoted: { es: '«{word}»', en: '“{word}”' },
  picture: {
    es: 'Mapa con {count} artículos numerados alrededor de un centro, en cuatro grupos: {groups}.',
    en: 'Map with {count} numbered articles around a center, in four groups: {groups}.',
  },
  pictureGroup: {
    es: '{topic} del {from} al {to}',
    en: '{topic} from {from} to {to}',
  },
  pictureArrow: {
    es: 'La flecha apunta a {bearing} desde arriba, en el sentido del reloj. Un arco marca {angle} entre ella y el artículo {number}.',
    en: 'The arrow points {bearing} clockwise from the top. An arc marks {angle} between it and article {number}.',
  },
  pictureStill: {
    es: 'La flecha está punteada, porque esta búsqueda no la usa.',
    en: 'The arrow is dashed, because this search does not use it.',
  },
  pictureLit: {
    es: 'Artículos iluminados: {numbers}.',
    en: 'Articles lit up: {numbers}.',
  },
  pictureDark: {
    es: 'Ningún artículo está iluminado.',
    en: 'No article is lit up.',
  },
} satisfies Record<string, Localized>

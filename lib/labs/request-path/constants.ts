import type { Localized } from '@/lib/i18n/types'

export const RANK = { good: 2, limited: 1, bad: 0 } as const

/** How long a request takes from one station to the next. */
export const LEG_SECONDS = 0.2

/**
 * The request whose good ending is a picture. Its words describe the drawing
 * the lab shows beside them.
 */
export const PICTURE_REQUEST = 'drawing'

/** The road. Sizes are units of the drawing, and pixels on a phone. */
export const ROAD = {
  /** From the edge of the road to the first lane. */
  edge: 3,
  /**
   * A wide lane holds its number with room to spare; many have to fit. Both are
   * odd, so a line down the middle fills whole pixels on a phone.
   */
  lane: { few: 31, many: 23 },
  /** Up to here, lanes are wide. */
  few: 2,
  corner: 14,
  /** On a phone, from the side to the road and from it to the words. */
  before: 5,
  after: 12,
} as const

export const TOKEN = {
  radius: 8.5,
  stroke: 1.5,
  /** Around the one in front of the reader, from its middle line to the pill. */
  ring: { gap: 3, stroke: 2 },
  /** Once it ends, it is as long as its number and its mark. */
  length: 37,
  fontSize: 13,
  /** From a check to the request it stops, with room for the ring. */
  gap: 8,
} as const

export const WIDE = {
  width: 640,
  /** From the side to the first and the last station. */
  margin: 47,
  lane: 26,
  /** How wide a letter is, on average, to know where a name breaks. */
  character: 7,
  name: { fontSize: 13.5, line: 16.5 },
  label: { fontSize: 13, line: 15.5 },
} as const

/** Along the road and across it, what each kind of station takes. */
export const STATION = {
  bar: 5,
  post: 4,
  model: { wide: 56, named: 70, phone: 48 },
  /** On a phone, the room a station has above its line, and below it. */
  reach: 28,
  /** How far the model stands out of the road on each side. */
  overhang: 5,
  source: 26,
  page: { width: 11, height: 14 },
} as const

export const NOTEBOOK = {
  width: 60,
  column: 26,
  line: 15,
  edge: 6,
  fontSize: 13,
  /** From the notebook down to the model. */
  stem: 10,
} as const

export const RESULT_STYLES = {
  good: {
    token: 'fill-success stroke-success',
    ink: 'fill-background',
    mark: 'stroke-background',
    line: 'stroke-success',
  },
  limited: {
    token: 'fill-card stroke-foreground',
    ink: 'fill-foreground',
    mark: 'stroke-foreground',
    line: 'stroke-muted-foreground',
  },
  bad: {
    token: 'fill-destructive stroke-destructive',
    ink: 'fill-background',
    mark: 'stroke-background',
    line: 'stroke-destructive',
  },
} as const

/** A check, a dash and a cross, drawn around their center. */
export const RESULT_MARKS = {
  good: 'm-5 .5 3.5 3.5 6.5-7.5',
  limited: 'M-4.5 0h9',
  bad: 'm-4-4 8 8m0-8-8 8',
} as const

/**
 * An ending and its picture, all in the same place, which is as tall as the
 * tallest. With large browser text the picture goes below.
 */
export const RESULT_PLACE =
  'col-start-1 row-start-1 flex flex-wrap items-center content-center gap-x-4 gap-y-2'

export const REQUEST_PATH_TEXT = {
  title: { es: 'El camino de una solicitud', en: 'The path of a request' },
  task: {
    es: 'Envíe las solicitudes, cambie una opción y envíelas otra vez.',
    en: 'Send the requests, change an option and send them again.',
  },
  requests: { es: 'Solicitudes', en: 'Requests' },
  send: { es: 'Enviar', en: 'Send' },
  sendAll: { es: 'Enviar todas', en: 'Send all' },
  toStart: { es: 'Volver al principio', en: 'Back to the start' },
  allLayers: { es: 'Activar todas las capas', en: 'Turn every layer on' },
  same: { es: 'sin cambios', en: 'no changes' },
  /** In the place of an ending, until the request gets to it. */
  noEnding: {
    es: 'Aquí verá cómo termina la solicitud.',
    en: 'Here you will see how the request ends.',
  },
  good: { es: 'Buen final.', en: 'Good ending.' },
  limited: { es: 'Final a medias.', en: 'Mixed ending.' },
  bad: { es: 'Mal final.', en: 'Bad ending.' },
  cost: {
    es: '{text} Tardó {time}, y mil solicitudes cuestan {price}.',
    en: '{text} It took {time}, and a thousand requests cost {price}.',
  },
  waiting: {
    es: 'Las {total} solicitudes están en la primera estación, «{start}».',
    en: 'The {total} requests are at the first station, “{start}”.',
  },
  /** While they move, before any of them has an ending to read. */
  oneMoving: {
    es: 'La solicitud {number} va en camino.',
    en: 'Request {number} is on its way.',
  },
  allMoving: {
    es: 'Las {total} solicitudes van en camino.',
    en: 'The {total} requests are on their way.',
  },
  changed: {
    es: 'El camino cambió, así que las solicitudes volvieron a la primera estación. Envíelas otra vez.',
    en: 'The path changed, so the requests are back at the first station. Send them again.',
  },
  unsent: {
    es: 'La solicitud {number} está en la primera estación, «{start}».',
    en: 'Request {number} is at the first station, “{start}”.',
  },
  stopped: {
    es: 'La solicitud {number} se detuvo en «{station}».',
    en: 'Request {number} stopped at “{station}”.',
  },
  arrived: {
    es: 'La solicitud {number} llegó hasta «{station}».',
    en: 'Request {number} got as far as “{station}”.',
  },
  /** A check let it through and took something out of its answer. */
  arrivedChanged: {
    es: 'La solicitud {number} llegó hasta «{station}», pero su respuesta cambió en «{check}».',
    en: 'Request {number} got as far as “{station}”, but its answer was changed at “{check}”.',
  },
  isBest: {
    es: 'Es el mejor final que puede tener.',
    en: 'That is the best ending it can have.',
  },
  canImprove: {
    es: 'Con otras opciones puede terminar mejor.',
    en: 'It can end better with other options.',
  },
  isCheaper: {
    es: 'Otra opción termina igual de bien y cuesta menos.',
    en: 'Another option ends just as well and costs less.',
  },
  /** After a good ending that the count leaves out, or it would look wrong. */
  costsMore: {
    es: 'La solicitud {number} terminó bien, pero otra opción cuesta menos.',
    en: 'Request {number} ended well, but another option costs less.',
  },
  tooMany: {
    es: 'Hay {n} cambios a la vez. ¿A cuál de ellos se debe el resultado?',
    en: 'There are {n} changes at once. Which one made the difference?',
  },
  tally: {
    es: 'Solicitudes que llegaron a su mejor final con esta configuración: {n} de {total}.',
    en: 'Requests that reached their best ending with this setup: {n} of {total}.',
  },
  together: {
    es: 'Encuentre una configuración con la que todas las solicitudes tengan su mejor final.',
    en: 'Find one setup that gives every request its best ending.',
  },
  alone: {
    es: 'Lleve cada solicitud mala a su mejor final cambiando una sola capa.',
    en: 'Get each bad request to its best ending by changing only one layer.',
  },
  each: {
    es: 'Encuentre la mejor opción para cada solicitud.',
    en: 'Find the best option for each request.',
  },
  /** The text alternative of the drawing. */
  picture: {
    es: 'Un camino con {total} estaciones: {stations}. {requests}',
    en: 'A path with {total} stations: {stations}. {requests}',
  },
  simulated: {
    es: 'El camino está simplificado y los finales ya están escritos. Los tiempos y precios, si aparecen, son inventados.',
    en: 'The path is simplified and the endings are written beforehand. Times and prices, where shown, are invented.',
  },
} satisfies Record<string, Localized>

/** How another model takes its place on the road. */
export const MOVE = { duration: 0.3, ease: 'easeOut' } as const

import type { Localized } from '@/lib/i18n/types'

/** The four ways a model in production can answer. */
export const MODES = [
  'real-time',
  'serverless',
  'asynchronous',
  'batch',
] as const

/** Invented, and said so in the note. Seconds, except the prices. */
export const RULES = {
  day: 24 * 3600,
  /** A serverless start after a quiet spell. */
  coldStart: 5,
  /** How long serverless stays warm, and an empty queue keeps its machine. */
  quiet: 15 * 60,
  /** Turning on a machine for a queue or a batch. */
  machineStart: 5 * 60,
  /** What a second of work costs against a second of a machine left on. */
  serverlessPrice: 3,
} as const

/**
 * A day as a strip. It has no text, which is HTML beside it, so the same strip
 * serves a phone and a wide lab.
 */
export const STRIP = {
  width: 310,
  height: 16,
  /** The line of requests, taller than the ways to answer. */
  laneHeight: 28,
  /** The dot on the request that waits longest, over the tallest mark. */
  dot: 3,
  /** A few seconds of a day would not be seen. */
  minBar: 2.5,
  /** Less than a bar, so the machine that works stays inside the one that is on. */
  minWork: 2,
  /** Requests this close share a mark: a quarter of an hour. */
  slot: 15 * 60,
  mark: 2,
  /** Thin, because in each slot the machine is on for an instant. */
  blink: 1,
  /** More stretches than these are drawn by slots. */
  maxBars: 96,
} as const

/** The height of a mark goes from one request to this many at once. */
export const MARK = { low: 9, high: 20, requests: 40 } as const

/** Hours with a name under the strip. Every other one fits with large text. */
export const HOURS = [0, 6, 12, 18, 24] as const

/**
 * Where the closer look opens from: the strip takes the whole width on a phone
 * and the middle column in a wide lab. The columns are in `inference-modes-*`.
 */
export const WEDGES = {
  narrow: { width: 310, height: 14, from: 0, track: 310 },
  wide: { width: 640, height: 18, from: 166.4, track: 307.2 },
} as const

/** The bar of the closer look, at both widths. */
export const CLOSER = {
  narrow: { width: 284, height: 20 },
  wide: { width: 520, height: 20 },
  /** The longer of the wait and the limit ends here, so what follows shows. */
  reach: 0.92,
  /** A part too short for its scale still leaves a mark. */
  minPart: 1.5,
} as const

/** What happens during a wait, in the bar and beside its name. */
export const PART_CLASSES = {
  rest: 'fill-none stroke-foreground/60 [stroke-dasharray:3_2]',
  start: 'fill-signal/25 stroke-signal',
  work: 'fill-signal stroke-signal',
} as const

/**
 * The machine in a strip: on, and at work. What is on without work has the colors
 * of a start-up, so one legend serves both drawings.
 */
export const MACHINE_CLASSES = {
  selected: { on: PART_CLASSES.start, work: 'fill-signal' },
  tried: {
    on: 'fill-foreground/15 stroke-foreground/50',
    work: 'fill-foreground/60',
  },
} as const

/** One day takes this long to pass, in seconds. */
export const SWEEP_SECONDS = 1.2

export const CLOSER_TRANSITION = { duration: 0.5, ease: 'easeOut' } as const

export const MODE_TEXT = {
  'real-time': { es: 'En tiempo real', en: 'Real-time' },
  serverless: { es: 'Sin servidor', en: 'Serverless' },
  asynchronous: { es: 'Asincrónica', en: 'Asynchronous' },
  batch: { es: 'Por lotes', en: 'Batch' },
} satisfies Record<(typeof MODES)[number], Localized>

export const PART_TEXT = {
  rest: {
    es: 'Mientras llegan las demás: {time}',
    en: 'While the rest arrive: {time}',
  },
  start: { es: 'Arranque: {time}', en: 'Start-up: {time}' },
  work: { es: 'Trabajo: {time}', en: 'Work: {time}' },
} satisfies Record<'rest' | 'start' | 'work', Localized>

export const INFERENCE_MODES_TEXT = {
  title: { es: 'Un día de solicitudes', en: 'A day of requests' },
  task: {
    es: 'Elija un trabajo, pruebe las cuatro formas de responder y compare cuánto tardan y cuánto cuestan.',
    en: 'Choose a job, try the four ways to answer and compare how long they take and what they cost.',
  },
  jobs: { es: 'El trabajo', en: 'The job' },
  modes: { es: 'Cómo responder', en: 'How to answer' },

  requests: { es: 'Solicitudes: {count}', en: 'Requests: {count}' },
  requestsPicture: {
    es: 'Solicitudes del día: {count}. Hora de la primera: {first}. Hora de la última: {last}.',
    en: 'Requests in one day: {count}. Time of the first: {first}. Time of the last: {last}.',
  },

  untried: { es: 'Sin probar', en: 'Not tried' },
  best: { es: 'Mejor', en: 'Best' },
  works: { es: 'A tiempo', en: 'In time' },
  late: { es: 'Tarde', en: 'Too late' },
  big: { es: 'No entra', en: 'Doesn’t fit' },
  unit: { es: 'Minutos de máquina', en: 'Machine minutes' },
  working: { es: 'Máquina trabajando', en: 'Machine working' },
  idle: { es: 'Encendida sin trabajar', en: 'On but idle' },
  legend: {
    es: 'El número es lo que cuesta el día. Sin servidor, cada minuto cuesta el triple.',
    en: 'The number is what the day costs. Each serverless minute costs triple.',
  },

  wait: { es: 'La espera más larga', en: 'The longest wait' },
  waitFrom: {
    es: 'La espera más larga, desde las {at}',
    en: 'The longest wait, from {at}',
  },
  size: { es: 'Lo que pesa cada solicitud', en: 'The size of each request' },
  effort: {
    es: 'Lo que tarda cada solicitud',
    en: 'The time each request takes',
  },
  accepts: { es: 'Acepta {limit}', en: 'Accepts {limit}' },
  megabytes: { es: '{size} MB', en: '{size} MB' },
  hoursAndMinutes: { es: '{hours} y {minutes}', en: '{hours} and {minutes}' },

  startPicture: {
    es: 'Ninguna forma elegida. El trabajo acepta una espera de {patience}.',
    en: 'Nothing chosen yet. The job accepts a wait of {patience}.',
  },
  dayPicture: {
    es: '{mode}. Tramos con la máquina encendida: {times}. Tiempo encendida: {on}. Tiempo trabajando: {work}. La solicitud que más espera llega a las {at} y recibe la respuesta en {wait}. El trabajo acepta {patience}.',
    en: '{mode}. Stretches with the machine on: {times}. Time on: {on}. Time working: {work}. The request that waits longest arrives at {at} and gets its answer in {wait}. The job accepts {patience}.',
  },
  refusedPicture: {
    es: '{mode}. No entra ninguna solicitud. {title}: {value}. Esta forma acepta {limit}.',
    en: '{mode}. None of the requests fit. {title}: {value}. This way accepts {limit}.',
  },

  start: {
    es: 'La línea de arriba muestra cuándo llegan las solicitudes de este trabajo: {count} en el día. Elija una forma de responder.',
    en: 'The top line shows when this job’s requests arrive: {count} in one day. Choose a way to answer.',
  },
  readBest: {
    es: '{why} Es la forma más barata de responder a tiempo: {on} de máquina encendida.',
    en: '{why} It’s the cheapest way to answer in time: the machine was on for {on}.',
  },
  readOnly: {
    es: '{why} Es la única forma de responder a tiempo: la espera más larga fue de {wait}.',
    en: '{why} It’s the only way to answer in time. The longest wait was {wait}.',
  },
  readWorks: {
    es: 'Responde a tiempo, pero la máquina estuvo encendida {on} y solo trabajó {work}. Hay otra forma que cuesta menos.',
    en: 'It answers in time, but the machine was on for {on} and only worked for {work}. Another way costs less.',
  },
  readQueue: {
    es: 'Responde a tiempo. La máquina estuvo encendida {on}: {start} para arrancar, {work} de trabajo y {idle} con la cola vacía. Hay otra forma que cuesta menos.',
    en: 'It answers in time. The machine was on for {on}: {start} to start up, {work} of work and {idle} with an empty queue. Another way costs less.',
  },
  readTriple: {
    es: 'Responde a tiempo. Entre todas, las solicitudes usaron {used} de máquina, y sin servidor cada minuto cuesta el triple. Hay otra forma que cuesta menos.',
    en: 'It answers in time. Together, the requests used {used} of machine time, and each serverless minute costs triple. Another way costs less.',
  },
  readLate: {
    es: 'La espera más larga fue de {wait}, y este trabajo solo acepta {patience}.',
    en: 'The longest wait was {wait}, and this job only accepts {patience}.',
  },
  readBig: {
    es: 'Cada solicitud pesa {size} y tarda {time}. Esta forma acepta hasta {limitSize} y {limitTime}.',
    en: 'Each request is {size} and takes {time}. This way accepts up to {limitSize} and {limitTime}.',
  },

  goal: {
    es: 'Encuentre, para cada trabajo, la forma más barata de responder a tiempo.',
    en: 'For each job, find the cheapest way to answer in time.',
  },
  goalReached: {
    es: 'La mejor forma para cada trabajo depende de cuándo llegan las solicitudes, cuánto pesan o tardan y quién espera la respuesta. {pairs}',
    en: 'The best way for each job depends on when the requests arrive, how big or slow they are and who is waiting for the answer. {pairs}',
  },
  pair: { es: '{job}: {mode}.', en: '{job}: {mode}.' },

  simulated: {
    es: 'Los tiempos de arranque, los 15 minutos que la máquina sigue encendida con la cola vacía, los precios y las solicitudes son inventados. Cada máquina atiende las solicitudes de una en una. Los límites de tamaño y de tiempo son los de Amazon SageMaker AI en la fecha que da la lección. Por lotes no hay límite en este laboratorio.',
    en: 'The start-up times, the 15 minutes the machine stays on with an empty queue, the prices and the requests are invented. Each machine takes requests one at a time. The size and time limits are those of Amazon SageMaker AI on the date given in the lesson. Batch has no limit in this lab.',
  },
} satisfies Record<string, Localized>

import type { Localized } from '@/lib/i18n/types'
import type {
  ChainFrame,
  ChainLook,
  ChainMark,
  ChainTransitions,
} from '@/lib/labs/chain-builder/types'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import type { ChainBuilderSpec } from '@/lib/labs/schema'

/** The most connectors one order may need. */
export const MAX_LINKS = 3

/**
 * A 375px page leaves about 310px for the narrow drawing, so a unit is a pixel.
 * Its text is larger, because a 320px page shrinks it. The wide one takes over
 * where it has its 640px. Both have room for the longest chain, stopped at its
 * first block.
 */
export const FRAMES = {
  narrow: {
    axis: 'y',
    width: 310,
    height: 352,
    start: 5,
    end: 351,
    piece: { body: 34, reach: 8, size: 44, lane: 28 },
    block: {
      length: 36,
      size: 278,
      lane: 16,
      name: { x: 70, y: 19, anchor: 'start' },
    },
    cap: { length: 24, check: { x: 78, y: 12 } },
    stopGap: 22,
    waitGap: 4,
    label: { x: 86, y: 22, maxCharacters: 28, maxLines: 1 },
    caption: { x: 86, y: 11, drop: 5 },
    nameCharacters: 28,
    fontSize: 15,
    lineHeight: 16,
  },
  wide: {
    axis: 'x',
    width: 640,
    height: 138,
    start: 2,
    end: 638,
    piece: { body: 36, reach: 10, size: 44, lane: 30 },
    block: {
      length: 116,
      size: 64,
      lane: 20,
      name: { x: 63, y: 32, anchor: 'middle' },
    },
    cap: { length: 36, check: { x: 22, y: 32 } },
    stopGap: 26,
    waitGap: 8,
    label: { x: 0, y: 102, maxCharacters: 13, maxLines: 3 },
    caption: { x: 0, y: 12, drop: 0 },
    nameCharacters: 14,
    fontSize: 13,
    lineHeight: 15,
  },
} as const satisfies Record<string, ChainFrame>

/** How round the corners of a piece and of a block are. */
export const CORNERS = { piece: 7, block: 10 } as const

/** How far a new block travels to its place. */
export const ENTRY = 28

/** The side of the square every mark is drawn in. */
export const MARK_SIZE = 26

/** What each piece carries, in outline, so it reads without color. */
export const MARK_PATHS: Record<ChainMark, string> = {
  text: 'M4 6h18M4 11h13M4 16h18M4 21h9',
  audio: 'M3 10.5v5M8 6v14M13 3v20M18 7.5v11M23 11v4',
  photo:
    'M5 4.5h16a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM3.5 18.5l6-6.5 5 5 3-2.5 5 4M17.8 7.8a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Z',
  drawing:
    'M13 2v2.5M4.5 4.5h17v12h-17ZM9.5 16.5 6.5 24M16.5 16.5l3 7.5M13 16.5V21M8 12.5c1.5-4.5 4-4.5 5-1.5s3.5 2 5-3',
  table: 'M3 4.5h20v17H3ZM3 10h20M3 15.8h20M10.5 4.5v17',
  labels:
    'M3.5 3.5h12.5l5.5 4.2-5.5 4.3H3.5ZM3.5 15.5h9l5.5 4.2-5.5 4.3h-9ZM7.5 7.7h.01M7.5 19.7h.01',
  vector: 'M4 3v19h19M4 22 19 8M12.5 7.5h7V14.5',
  code: 'M7.5 7.5 2.5 13l5 5.5M18.5 7.5l5 5.5-5 5.5M15.5 4.5l-5 17',
  call: 'M5 4h16a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 21 18h-8.5L7 23v-5H5a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 5 4ZM8.5 11h.01M13 11h.01M17.5 11h.01',
}

/** A call is speech too, so whatever takes one can take the other. */
export const KIN: Partial<Record<ChainMark, ChainMark>> = { call: 'audio' }

const SPEECH_EDGE =
  '0 0, .08 0, .08 1.33 .5 1.33 .5 0, .5 1.33 .92 1.33 .92 0, 1 0'

/**
 * The front edge of a piece in each kind of form. A block has the same edge cut
 * into it, so a reader sees what fits before reading any name.
 *
 * Each place is how far across the edge and how far forward. Three places
 * together are a curve, with its two control points first. The edge stays
 * between 0 and 1, and a control point can go past 1 to pull the curve there.
 */
export const EDGES: Record<ChainMark, string> = {
  text: '0 0, .3 0, .3 1, .7 1, .7 0, 1 0',
  audio: SPEECH_EDGE,
  photo: '0 0, .2 0, .2 1.33 .8 1.33 .8 0, 1 0',
  drawing: '0 0, .14 0, .8 1, .8 0, 1 0',
  table: '0 0, .14 0, .14 1, .38 1, .38 0, .62 0, .62 1, .86 1, .86 0, 1 0',
  labels: '0 0, .5 1, 1 0',
  vector: '0 0, .17 1, .33 0, .5 1, .67 0, .83 1, 1 0',
  code: '0 1, .5 0, 1 1',
  call: SPEECH_EDGE,
}

export const LOOKS: Record<ChainLook, { piece: string; mark: string }> = {
  current: { piece: 'fill-signal stroke-signal', mark: 'stroke-background' },
  passed: { piece: 'fill-signal/12 stroke-signal', mark: 'stroke-signal' },
  other: {
    piece: 'fill-card stroke-foreground/50',
    mark: 'stroke-muted-foreground',
  },
  empty: {
    piece: 'fill-none stroke-foreground/50',
    mark: 'stroke-muted-foreground',
  },
}

/**
 * In seconds, as Motion takes it. The block arrives, the piece tries it or comes
 * out of it, and a finished chain closes.
 */
export const CHAIN_TRANSITIONS = {
  block: { duration: 0.25, ease: 'easeOut' },
  result: {
    duration: 0.25,
    delay: 0.25,
    ease: 'easeOut',
    // Until the block is there to hide it, the piece is not shown.
    opacity: { duration: 0, delay: 0.25 },
  },
  attempt: { duration: 0.5, delay: 0.25, ease: 'easeInOut' },
  cross: { duration: 0.15, delay: 0.6 },
  close: { duration: 0.4, delay: 0.5, ease: 'easeInOut' },
  done: { duration: 0.2, delay: 0.85 },
  open: { duration: 0.25, ease: 'easeOut' },
} as const satisfies ChainTransitions

export const STILL_TRANSITIONS: ChainTransitions = {
  block: STILL_TRANSITION,
  result: STILL_TRANSITION,
  attempt: STILL_TRANSITION,
  cross: STILL_TRANSITION,
  close: STILL_TRANSITION,
  done: STILL_TRANSITION,
  open: STILL_TRANSITION,
}

/** A kind of form inside a sentence. */
export const MARK_TEXT: Record<ChainMark, Localized> = {
  text: { es: 'texto', en: 'text' },
  audio: { es: 'audio', en: 'audio' },
  photo: { es: 'una foto', en: 'a photo' },
  drawing: { es: 'una imagen', en: 'an image' },
  table: { es: 'datos en una tabla', en: 'data in a table' },
  labels: { es: 'etiquetas', en: 'labels' },
  vector: { es: 'un vector', en: 'a vector' },
  code: { es: 'código', en: 'code' },
  call: { es: 'una llamada', en: 'a call' },
}

/** What changes between a lab about services and one about models. */
export const KIND_TEXT: Record<
  ChainBuilderSpec['connectorKind'],
  { add: Localized; simulated: Localized }
> = {
  service: {
    add: {
      es: 'Agregue un servicio (hasta {max})',
      en: 'Add a service (up to {max})',
    },
    simulated: {
      es: 'Cada servicio hace aquí solo lo que piden estos trabajos, con muestras inventadas.',
      en: 'Here each service only does what these jobs need. The samples are invented.',
    },
  },
  model: {
    add: {
      es: 'Agregue un modelo (hasta {max})',
      en: 'Add a model (up to {max})',
    },
    simulated: {
      es: 'Cada modelo hace aquí solo lo que piden estos trabajos, con muestras inventadas.',
      en: 'Here each model only does what these jobs need. The samples are invented.',
    },
  },
}

export const CHAIN_BUILDER_TEXT = {
  title: {
    es: '¿Qué entra y qué sale?',
    en: 'What goes in and what comes out?',
  },
  task: {
    es: 'Elija un trabajo y agregue pasos hasta que lo que entra se convierta en lo que se pide.',
    en: 'Choose a job and add steps until what goes in becomes what is needed.',
  },
  orders: { es: 'Trabajos', en: 'Jobs' },
  remove: { es: 'Quitar el último', en: 'Remove the last one' },
  clear: { es: 'Vaciar', en: 'Clear' },
  goesIn: { es: 'Entra', en: 'Goes in' },
  wanted: { es: 'Se pide', en: 'Needed' },
  sample: { es: 'Ahora tiene:', en: 'Now you have:' },
  or: { es: '{list} o {last}', en: '{list} or {last}' },
  empty: {
    es: 'Tiene «{from}» y hace falta «{to}». Agregue el primer paso.',
    en: 'You have “{from}” and need “{to}”. Add the first step.',
  },
  passed: {
    es: '{connector} recibió «{a}» y entregó «{b}». Todavía falta llegar a «{to}».',
    en: '{connector} took “{a}” and gave “{b}”. You still need “{to}”.',
  },
  full: {
    es: 'Ya hay {max} pasos: quite el último para probar otro.',
    en: 'There are {max} steps already: remove the last one to try another.',
  },
  refused: {
    es: '{connector} no pudo recibir «{form}». Aquí recibe {takes}.',
    en: '{connector} could not take “{form}”. Here it accepts {takes}.',
  },
  unhelpful: {
    es: '{connector} sí recibe {mark}, pero aquí entrega {gives}, y el trabajo pide «{to}».',
    en: '{connector} does accept {mark}, but here it gives {gives}, and the job asks for “{to}”.',
  },
  retry: {
    es: 'Quítelo y pruebe con otro.',
    en: 'Remove it and try another one.',
  },
  waiting: {
    es: 'Lo que agregó después se queda esperando. Quite pasos hasta sacar el que no sirvió.',
    en: 'Everything after this step has to wait. Remove steps until the one that did not work is gone.',
  },
  wentPast: {
    es: 'Ya había llegado a «{to}», que es lo que pide el trabajo. Quite lo que agregó después.',
    en: 'You had already reached “{to}”, which is what the job asks for. Remove what you added after it.',
  },
  longerThanOne: {
    es: 'Esta cadena también sirve, aunque bastaba un solo paso.',
    en: 'This chain works too, although one step was enough.',
  },
  longer: {
    es: 'Esta cadena también sirve, aunque bastaban {n} pasos.',
    en: 'This chain works too, although {n} steps were enough.',
  },
  goal: {
    es: 'Resuelva los {n} trabajos.',
    en: 'Get the {n} jobs done.',
  },
  goalHint: {
    es: 'Resueltos: {done} de {n}.',
    en: 'Done: {done} of {n}.',
  },
  picture: {
    es: 'Cadena. Entra «{from}» y se pide «{to}».',
    en: 'Chain. “{from}” goes in and “{to}” is needed.',
  },
  pictureEmpty: {
    es: 'Entre un extremo y otro todavía no hay nada.',
    en: 'There is nothing between the two ends yet.',
  },
  pictureGave: {
    es: '{connector} entrega «{form}».',
    en: '{connector} gives “{form}”.',
  },
  pictureRefused: {
    es: '{connector} tiene un hueco con otra forma, para recibir {takes}. Una cruz indica que lo que llega no entra.',
    en: '{connector} has an opening of another shape, for {takes}. A cross shows that what arrives does not go in.',
  },
  pictureUnhelpful: {
    es: '{connector} recibe lo que llega y entrega {gives}. Una cruz indica que eso no sirve para el trabajo.',
    en: '{connector} takes what arrives and gives {gives}. A cross shows that the job cannot use that.',
  },
  pictureWaiting: {
    es: '{connector} se queda esperando.',
    en: '{connector} is left waiting.',
  },
  pictureDone: {
    es: 'La cadena está cerrada: lo que sale es lo que se pide.',
    en: 'The chain is closed: what comes out is what is needed.',
  },
} satisfies Record<string, Localized>

import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type {
  Choices,
  Frame,
  History,
  Kind,
} from '@/lib/labs/context-window/types'

export const NOTHING_ON: Choices = {
  trim: false,
  apart: false,
  brief: false,
  keep: false,
  compact: false,
  history: 'all',
}

export const HISTORIES: readonly History[] = ['all', 'summary', 'sliding']

export const LETTERS = ['A', 'B', 'C', 'D'] as const

/** One row for each request, for a phone and for a wide lab. */
export const FRAMES = {
  narrow: {
    width: 310,
    left: 27,
    line: 280,
    over: { min: 18, max: 26 },
    top: 25,
    bar: 18,
    pitch: 29,
    number: { x: 10, radius: 9 },
    titleX: null,
    fontSize: 12,
    letter: 6.8,
    pin: 8.5,
    apart: { gap: 10, name: 18 },
  },
  wide: {
    width: 640,
    left: 190,
    line: 600,
    over: { min: 20, max: 34 },
    top: 28,
    bar: 22,
    pitch: 34,
    number: { x: 12, radius: 10 },
    titleX: 30,
    fontSize: 13,
    letter: 7.3,
    pin: 9.5,
    apart: { gap: 12, name: 20 },
  },
} satisfies Record<string, Frame>

/**
 * A phone narrower than the small drawing shrinks it, so its text grows to stay
 * at 12 pixels or more on screen.
 */
export const SMALL_TEXT = '@max-[19rem]:text-[14.5px]'

export const MOVE_TRANSITION: Transition = {
  duration: 0.55,
  ease: [0.3, 0.1, 0.2, 1],
}

/** A cross drawn around its center. */
export const CROSS = 'm-3.5-3.5 7 7m0-7-7 7'

/** The thinnest a block is drawn, so nothing sent is invisible. */
export const THINNEST = 1.5

/** The kinds that are an outline, so color alone never tells two apart. */
export const OUTLINED: readonly Kind[] = ['tools', 'summary']

export const KIND_FILLS: Record<Kind, string> = {
  instructions: 'fill-foreground/55',
  tools: 'fill-card stroke-foreground/60',
  messages: 'fill-signal/35',
  result: 'fill-signal',
  summary: 'fill-card stroke-signal',
  kept: 'fill-success',
}

export const KIND_NAMES: Record<
  Exclude<Kind, 'kept'>,
  { name: Localized; short: Localized; inText: Localized }
> = {
  instructions: {
    name: { es: 'Instrucciones', en: 'Instructions' },
    short: { es: 'Instrucciones', en: 'Instructions' },
    inText: { es: 'las instrucciones', en: 'the instructions' },
  },
  tools: {
    name: { es: 'Definiciones de herramientas', en: 'Tool definitions' },
    short: { es: 'Definiciones', en: 'Definitions' },
    inText: {
      es: 'las definiciones de herramientas',
      en: 'the tool definitions',
    },
  },
  messages: {
    name: { es: 'Mensajes', en: 'Messages' },
    short: { es: 'Mensajes', en: 'Messages' },
    inText: { es: 'los mensajes', en: 'the messages' },
  },
  result: {
    name: { es: 'Resultados de herramientas', en: 'Tool results' },
    short: { es: 'Resultados', en: 'Tool results' },
    inText: { es: 'los resultados de herramientas', en: 'the tool results' },
  },
  summary: {
    name: { es: 'Resumen', en: 'Summary' },
    short: { es: 'Resumen', en: 'Summary' },
    inText: { es: 'el resumen', en: 'the summary' },
  },
}

export const CONTEXT_WINDOW_TEXT = {
  title: {
    es: 'Qué recibe Claude en cada turno',
    en: 'What Claude receives in each turn',
  },
  task: {
    es: 'Avance turno a turno y pruebe los controles. Cada fila es una solicitud completa, y cada hilo es un dato que Claude tiene que conservar.',
    en: 'Move turn by turn and try the controls. Each row is a whole request, and each thread is a fact that Claude has to keep.',
  },
  turn: { es: 'Turno', en: 'Turn' },
  turnOf: { es: '{at} de {total}', en: '{at} of {total}' },
  previous: { es: 'Turno anterior', en: 'Previous turn' },
  next: { es: 'Turno siguiente', en: 'Next turn' },
  receives: { es: 'Claude recibe', en: 'Claude receives' },
  tokensOf: {
    es: '{total} de {capacity} tokens',
    en: '{total} of {capacity} tokens',
  },
  rejected: { es: 'No cabe', en: 'Doesn’t fit' },
  fits: { es: 'Caben {capacity} tokens', en: '{capacity} tokens fit' },
  compactsAt: {
    es: 'Aquí compacta solo: {capacity} tokens',
    en: 'Compacts on its own here: {capacity} tokens',
  },
  auto: { es: 'compactó solo', en: 'auto-compacted' },
  command: { es: '/compact', en: '/compact' },
  key: { es: 'De qué se compone', en: 'What it is made of' },
  knows: { es: 'Lo que Claude sabe ahora', en: 'What Claude knows now' },
  pending: { es: 'Todavía no se habla de esto', en: 'Not mentioned yet' },
  unsent: {
    es: 'La solicitud no llegó a Claude',
    en: 'The request never reached Claude',
  },
  returns: { es: 'devuelve {tokens}', en: 'returns {tokens}' },
  unused: { es: 'sin usar', en: 'not used' },
  waits: { es: 'desde el turno {turn}', en: 'from turn {turn}' },
  history: { es: 'Historial que se envía', en: 'History that is sent' },
  goalReject: {
    es: 'Llegue al turno {last} sin que la API rechace ninguna solicitud y con todo lo que Claude necesita saber.',
    en: 'Get to turn {last} with everything Claude needs to know, and without the API rejecting a request.',
  },
  goalCompact: {
    es: 'Llegue al turno {last} con todo lo que Claude necesita saber y sin que Claude Code compacte por su cuenta.',
    en: 'Get to turn {last} with everything Claude needs to know, and without Claude Code compacting on its own.',
  },
  hint: {
    es: 'Busque el bloque más largo de la fila que falla y el turno en el que un hilo cambia.',
    en: 'Look for the longest block in the row that fails, and the turn where a thread changes.',
  },
  simulated: {
    es: 'Los tamaños son inventados, y la ventana es mucho más pequeña que las de hoy para que se llene en pocos turnos. En una ventana grande también conviene quitar lo que sobra, porque un contexto lleno de ruido empeora las respuestas y cuesta más. Cada fila muestra la última solicitud de su turno, y lo que queda de cada dato está escrito de antemano.',
    en: 'The sizes are invented, and the window is much smaller than today’s, so that it fills in a few turns. In a large window it also pays to remove what is not needed, because a context full of noise makes answers worse and costs more. Each row shows the last request of its turn, and what is left of each fact was written in advance.',
  },
  simulatedNotes: {
    es: 'Aquí Claude vuelve a leer las notas después de cada compactación.',
    en: 'Here Claude reads the notes again after each compaction.',
  },
} satisfies Record<string, Localized>

export const FATE_TEXT = {
  exact: { es: 'Exacto', en: 'Exact' },
  vague: { es: 'Vago', en: 'Vague' },
  gist: { es: 'En resumen, y basta', en: 'In short, and that’s enough' },
  lost: { es: 'Perdido', en: 'Lost' },
  /** The conversation still has it, and the window apart never got it. */
  untold: { es: 'No le llegó', en: 'Not told' },
  unsent: { es: 'Sin respuesta', en: 'No answer' },
} satisfies Record<string, Localized>

export const HISTORY_TEXT: Record<
  History,
  { label: Localized; text: Localized }
> = {
  all: {
    label: { es: 'Todo', en: 'All' },
    text: {
      es: 'Cada solicitud lleva todos los turnos anteriores.',
      en: 'Each request carries every earlier turn.',
    },
  },
  summary: {
    label: { es: 'Resumen', en: 'Summary' },
    text: {
      es: 'Los últimos {whole} turnos van completos, y los anteriores, en un resumen.',
      en: 'The last {whole} turns go whole, and the earlier ones as a summary.',
    },
  },
  sliding: {
    label: { es: 'Deslizante', en: 'Sliding' },
    text: {
      es: 'Ventana deslizante (sliding window): van los últimos {whole} turnos y nada de lo anterior.',
      en: 'Sliding window: the last {whole} turns go, and nothing from before.',
    },
  },
}

/** The sentences of the reading, put together in `readWindow`. */
export const READING_TEXT = {
  turn: { es: 'Turno {at}.', en: 'Turn {at}.' },
  resized: {
    es: 'Con este cambio, el turno {at} pasa de {from} a {to} tokens.',
    en: 'With this change, turn {at} goes from {from} to {to} tokens.',
  },
  same: {
    es: 'Este cambio deja el turno {at} del mismo tamaño.',
    en: 'This change leaves turn {at} the same size.',
  },
  later: {
    es: 'Este cambio se nota a partir del turno {turn}.',
    en: 'This change shows from turn {turn} on.',
  },
  noWindow: {
    es: 'El aviso solo hace falta en una ventana aparte. Aquí la conversación ya lo dice.',
    en: 'That is only needed in a separate window. Here the conversation already says it.',
  },
  size: {
    es: 'Claude recibe {total} tokens. Lo que más ocupa: {kind}, el {share}.',
    en: 'Claude receives {total} tokens. What takes the most space: {kind}, {share}.',
  },
  over: {
    es: 'La API rechaza la solicitud, porque mide {total} tokens y caben {capacity}. En este turno no hay respuesta. Lo que más ocupa: {kind}, el {share}.',
    en: 'The API rejects the request, because it measures {total} tokens and {capacity} fit. This turn gets no answer. What takes the most space: {kind}, {share}.',
  },
  overBefore: {
    es: 'El turno {turn} fue rechazado y quedó sin respuesta.',
    en: 'Turn {turn} was rejected and got no answer.',
  },
  auto: {
    es: 'Con {before} tokens ya no cabía, y Claude Code compactó por su cuenta: cambió los turnos anteriores por un resumen. Quedan {total}.',
    en: 'At {before} tokens it no longer fit, and Claude Code compacted on its own: it replaced the earlier turns with a summary. {total} are left.',
  },
  autoBefore: {
    es: 'En el turno {turn}, Claude Code compactó por su cuenta.',
    en: 'In turn {turn}, Claude Code compacted on its own.',
  },
  compact: {
    es: '/compact cambió los turnos anteriores por un resumen: de {before} tokens quedan {total}.',
    en: '/compact replaced the earlier turns with a summary: {total} of {before} tokens are left.',
  },
  vague: {
    es: 'El resumen dejó vago lo siguiente: {facts}.',
    en: 'The summary left this vague: {facts}.',
  },
  lost: {
    es: 'La ventana deslizante ya no trae lo siguiente: {facts}.',
    en: 'The sliding window no longer has this: {facts}.',
  },
  untold: {
    es: '{window} no ve la conversación, y nadie le avisó de esto: {fact}.',
    en: '{window} doesn’t see the conversation, and nobody told it about this: {fact}.',
  },
  kept: {
    es: 'Claude conserva todo lo que necesita hasta aquí.',
    en: 'Claude still has everything it needs so far.',
  },
} satisfies Record<string, Localized>

/** The text alternative of the drawing. */
export const PICTURE_TEXT = {
  rows: {
    es: 'Una fila por solicitud, de {capacity} tokens de ancho. {rows}.',
    en: 'One row for each request, {capacity} tokens wide. {rows}.',
  },
  row: { es: 'Turno {at}: {total} tokens', en: 'Turn {at}: {total} tokens' },
  over: { es: 'no cabe', en: 'doesn’t fit' },
  apart: {
    es: '{window} lee {total} tokens y devuelve {returns}.',
    en: '{window} reads {total} tokens and returns {returns}.',
  },
  threads: { es: 'Los hilos: {threads}.', en: 'The threads: {threads}.' },
} satisfies Record<string, Localized>

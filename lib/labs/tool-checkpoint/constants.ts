import type { Localized } from '@/lib/i18n/types'
import type {
  Frame,
  Message,
  Place,
  Shape,
} from '@/lib/labs/tool-checkpoint/types'

/** The conversations of a batch. */
export const BATCH = 40

/** The batches the record shows side by side. */
export const MAX_COLUMNS = 5

export const PLACES = [
  'none',
  'prompt',
  'before',
  'after',
] as const satisfies readonly Place[]

export const MESSAGES = ['bare', 'clear'] as const satisfies readonly Message[]

/** One shape for each way of writing the same value. */
export const SHAPES = [
  'triangle',
  'square',
  'diamond',
] as const satisfies readonly Shape[]

/** The radius of a mark as it is drawn here. Each size scales it. */
export const MARK_RADIUS = 5.5

/** The outline of each shape around its center, its line not included. */
export const SHAPE_PATHS: Record<Shape, string> = {
  disc: 'M4.75 0a4.75 4.75 0 1 1-9.5 0a4.75 4.75 0 0 1 9.5 0Z',
  triangle: 'M0-5 5 4H-5Z',
  square: 'M-4.2-4.2H4.2V4.2H-4.2Z',
  diamond: 'M0-5.6 5.6 0 0 5.6-5.6 0Z',
}

/** How long each stretch takes, in seconds. A whole run stays under five. */
export const LEGS = {
  /** From the first dot that leaves to the last one. */
  leaving: 0.8,
  /** To the next tool, or back from it. */
  aside: 0.35,
  toGate: 0.45,
  toTool: 0.35,
  toAfter: 0.35,
  toEnd: 0.45,
  /** Claude, or a check, reads. */
  pause: 0.15,
  /** The three stretches of the way back. */
  turn: 0.2,
  back: 0.3,
  enter: 0.2,
} as const

export const FRAMES = {
  narrow: {
    width: 288,
    height: 320,
    fontSize: 13.5,
    isUpright: true,
    seats: { rows: 10, along: 10.5, across: 10.2, radius: 4.6 },
    road: { x: 30, y: 90, width: 108, height: 170 },
    start: {
      x: 26,
      y: 32,
      width: 116,
      height: 66,
      center: [84, 73],
      name: { x: 84, y: 47, anchor: 'middle' },
    },
    end: {
      x: 26,
      y: 250,
      width: 116,
      height: 66,
      center: [84, 291],
      name: { x: 84, y: 265, anchor: 'middle' },
    },
    prompt: {
      x: 40,
      y: 2,
      width: 88,
      height: 24,
      badge: [40, 14],
      text: { x: 88, y: 18.5, anchor: 'middle' },
      target: { x: 22, y: 0, width: 130, height: 44 },
    },
    before: {
      at: 132,
      badge: [144, 132],
      wall: { x: 24, y: 129, width: 120, height: 6 },
      title: { x: 160, y: 130, anchor: 'start' },
      event: { x: 160, y: 147, anchor: 'start' },
      note: { x: 288, y: 130, anchor: 'end' },
      alone: 7,
      target: { x: 24, y: 106, width: 264, height: 48 },
    },
    tool: {
      x: 20,
      y: 158,
      width: 128,
      height: 36,
      name: { x: 160, y: 173, anchor: 'start' },
      note: { x: 160, y: 190, anchor: 'start' },
    },
    after: {
      at: 220,
      badge: [144, 220],
      wall: { x: 24, y: 217, width: 120, height: 6 },
      title: { x: 160, y: 218, anchor: 'start' },
      event: { x: 160, y: 235, anchor: 'start' },
      note: { x: 288, y: 218, anchor: 'end' },
      alone: 7,
      target: { x: 24, y: 198, width: 264, height: 48 },
    },
    lane: {
      turn: [11, 120],
      mouth: [11, 84],
      width: 16,
      bubble: [11, 102],
      path: 'M36 120H11V84H36',
    },
    tray: {
      x: 160,
      y: 52,
      width: 124,
      height: 46,
      pitch: 11,
      name: { x: 160, y: 45, anchor: 'start' },
      link: [
        [138, 75],
        [164, 75],
      ],
    },
    legend: { x: 166, y: 264, line: 20 },
    formats: { x: 166, y: 42, line: 19, name: null, missed: 266 },
  },
  wide: {
    width: 640,
    height: 272,
    fontSize: 13,
    isUpright: false,
    seats: { rows: 8, along: 12, across: 12, radius: 5.5 },
    road: { x: 80, y: 52, width: 480, height: 108 },
    start: {
      x: 8,
      y: 46,
      width: 90,
      height: 120,
      center: [53, 106],
      name: { x: 53, y: 40, anchor: 'middle' },
    },
    end: {
      x: 542,
      y: 46,
      width: 90,
      height: 120,
      center: [587, 106],
      name: { x: 587, y: 40, anchor: 'middle' },
    },
    prompt: {
      x: 18,
      y: 1,
      width: 80,
      height: 24,
      badge: [18, 13],
      text: { x: 62, y: 17.5, anchor: 'middle' },
      target: { x: 0, y: 0, width: 112, height: 46 },
    },
    before: {
      at: 200,
      badge: [200, 50],
      wall: { x: 197, y: 46, width: 6, height: 120 },
      title: { x: 200, y: 16, anchor: 'middle' },
      event: { x: 200, y: 33, anchor: 'middle' },
      note: { x: 134, y: 212, anchor: 'middle' },
      idleNote: { x: 200, y: 188, anchor: 'middle' },
      alone: 17,
      target: { x: 150, y: 0, width: 100, height: 170 },
    },
    tool: {
      x: 296,
      y: 42,
      width: 48,
      height: 128,
      name: { x: 320, y: 33, anchor: 'middle' },
      note: { x: 320, y: 188, anchor: 'middle' },
    },
    after: {
      at: 440,
      badge: [440, 50],
      wall: { x: 437, y: 46, width: 6, height: 120 },
      title: { x: 440, y: 16, anchor: 'middle' },
      event: { x: 440, y: 33, anchor: 'middle' },
      note: { x: 440, y: 188, anchor: 'middle' },
      alone: 17,
      target: { x: 390, y: 0, width: 100, height: 170 },
    },
    lane: {
      turn: [186, 186],
      mouth: [78, 186],
      width: 18,
      bubble: [134, 186],
      path: 'M186 154V186H78V160',
    },
    tray: {
      x: 8,
      y: 218,
      width: 124,
      height: 46,
      pitch: 11.5,
      name: { x: 142, y: 246, anchor: 'start' },
      link: [
        [30, 160],
        [30, 222],
      ],
    },
    legend: { x: 498, y: 196, line: 21 },
    formats: { x: 16, y: 209, line: 19, name: 122, missed: 246 },
  },
} satisfies Record<string, Frame>

/** Text in the drawing: code, a title, what went wrong and what can wait. */
export const TEXT_LOOKS = {
  plain: 'fill-foreground',
  code: 'fill-foreground font-mono tracking-tight',
  title: 'fill-foreground font-semibold',
  bad: 'fill-destructive font-medium',
  quiet:
    'fill-muted-foreground font-mono tracking-tight transition-colors group-hover:fill-foreground',
}

export const TOOL_CHECKPOINT_TEXT = {
  title: { es: 'Dónde se cumple una regla', en: 'Where a rule holds' },
  task: {
    es: 'Elija en qué lugar del camino vigila la regla y siga a 40 conversaciones. Cada punto es una.',
    en: 'Choose where on the road the rule stands guard, and follow 40 conversations. Each dot is one.',
  },
  rule: { es: 'La regla', en: 'The rule' },
  where: { es: '¿Dónde pone la regla?', en: 'Where do you put the rule?' },
  none: { es: 'Sin regla', en: 'No rule' },
  prompt: { es: 'Prompt', en: 'Prompt' },
  before: { es: 'Antes', en: 'Before' },
  after: { es: 'Después', en: 'After' },
  claude: { es: 'Claude', en: 'Claude' },
  tools: { es: '3 herramientas', en: '3 tools' },
  blocked: { es: 'detiene {count}', en: 'blocks {count}' },
  warned: { es: 'avisa {count}', en: 'warns {count}' },
  looked: { es: 'revisa {count}', en: 'checks {count}' },
  reads: { es: 'lo que lee Claude', en: 'what Claude reads' },
  nothing: { es: 'nada aún', en: 'nothing yet' },
  message: {
    es: 'El mensaje que recibe Claude',
    en: 'The message Claude gets',
  },
  another: { es: 'Enviar otras {total}', en: 'Send another {total}' },
  result: {
    es: 'En {count} de {total} conversaciones, {text}.',
    en: 'In {count} of {total} conversations, {text}.',
  },
  rest: { es: 'En {count}, {text}.', en: 'In {count}, {text}.' },
  lucky: {
    es: 'Esta vez salió bien en todas. La próxima puede no salir igual.',
    en: 'This time they all went well. The next batch may not.',
  },
  example: {
    es: 'Una de esas conversaciones: {text}',
    en: 'One of those conversations: {text}',
  },
  failing: {
    es: 'Cuando una sale mal, ocurre algo así: {text}',
    en: 'When one goes wrong, it looks like this: {text}',
  },
  record: {
    es: '{what} en cada grupo de {total}',
    en: '{what} in each batch of {total}',
  },
  place: { es: 'Lugar de la regla', en: 'Where the rule was' },
  batch: { es: 'Grupo {number}', en: 'Batch {number}' },
  untried: { es: 'sin probar', en: 'not tried' },
  drawing: {
    es: '{total} conversaciones van de Claude a {tool} y vuelven a Claude. {place} {ends}',
    en: '{total} conversations go from Claude to {tool} and back to Claude. {place} {ends}',
  },
  drawnNone: {
    es: 'La regla no está en ninguna parte.',
    en: 'The rule is nowhere.',
  },
  drawnPrompt: {
    es: 'La regla está en el prompt.',
    en: 'The rule is in the prompt.',
  },
  drawnBefore: {
    es: 'La regla está antes de la herramienta.',
    en: 'The rule is before the tool.',
  },
  drawnAfter: {
    es: 'La regla está después de la herramienta.',
    en: 'The rule is after the tool.',
  },
  drawnBlocked: {
    es: 'Detiene {count} llamadas, que vuelven a Claude.',
    en: 'It blocks {count} calls, which go back to Claude.',
  },
  drawnEnds: { es: 'Al final: {list}.', en: 'At the end: {list}.' },
  simulated: {
    es: 'Las conversaciones son inventadas, y también cuántas veces Claude se salta la regla. Ninguna fuente publica esa cifra. El control siempre acierta porque aquí su código no tiene errores, y uno real hay que probarlo.',
    en: 'The conversations are invented, and so is how often Claude misses the rule. No source publishes that figure. The check is always right because its code has no bugs here, and a real one has to be tested.',
  },
} satisfies Record<string, Localized>

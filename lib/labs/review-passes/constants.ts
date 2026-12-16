import type { Localized } from '@/lib/i18n/types'
import type {
  Attention,
  Reason,
  Reviewer,
  Way,
} from '@/lib/labs/review-passes/types'

export const REVIEWERS = ['author', 'thinking', 'new'] as const

/** In viewBox units, which are pixels on a 375px phone. */
export const SIZE = {
  width: 310,
  /** From the edge to the first file, and from each file to the next. */
  top: 2,
  pitch: 24,
  file: { x: 33, width: 200, height: 20, nameX: 40 },
  pass: { width: 25, left: 1, right: 284 },
  badge: { x: 247, radius: 9 },
  /** Where the lines that join two files go down. */
  lane: 268,
  bend: 7,
} as const

/** The lines of code of a file: where they start and end, in two rows. */
export const CODE = { from: 162, to: 226, gap: 4, rows: [-4, 4] } as const

/** How many pieces of a file's code light up, of the eight it has. */
export const LIT: Record<Attention, number> = {
  close: 8,
  partial: 4,
  skimmed: 1,
}

/** In seconds. */
export const PACE = { file: 0.07, across: 0.6, rest: 0.15 } as const

/**
 * A phone narrower than the drawing shrinks it, so its text grows to stay at 12
 * pixels or more on screen.
 */
export const SMALL_TEXT = '@max-[19rem]:text-[14.6px]'

/** Drawn around their center: the sign of a clash, and of a fixed idea. */
export const GLYPHS = {
  clash: 'M-4-1.8h8M-4 1.8h8M2-4.8l-4 9.6',
  idea: 'M-2.2 3.2c0-1.6-2.3-2.4-2.3-5a4.5 4.5 0 0 1 9 0c0 2.6-2.3 3.4-2.3 5zM-1.8 6h3.6',
} as const

export const WAY_TEXT: Record<Way, Localized> = {
  all: { es: 'Todo en una sola pasada', en: 'Everything in one pass' },
  bigger: {
    es: 'Una sola pasada, con una ventana de contexto más grande',
    en: 'One pass, with a larger context window',
  },
  files: { es: 'Una pasada por archivo', en: 'One pass per file' },
  both: {
    es: 'Una pasada por archivo y otra entre archivos',
    en: 'One pass per file, then one across files',
  },
}

export const REVIEWER_TEXT: Record<Reviewer, Localized> = {
  author: {
    es: 'La sesión que lo escribió',
    en: 'The session that wrote it',
  },
  thinking: {
    es: 'La misma sesión, pensando más (extended thinking)',
    en: 'The same session, with extended thinking',
  },
  new: { es: 'Una sesión nueva', en: 'A new session' },
}

export const REASON_TEXT: Record<Reason, Localized> = {
  read: {
    es: 'Encontrado: {file} se leyó con atención.',
    en: 'Found: {file} was read closely.',
  },
  agrees: {
    es: 'Encontrado: leyó {file} y {other} con atención, y dice lo mismo de los dos.',
    en: 'Found: it read {file} and {other} closely and says the same of both.',
  },
  questioned: {
    es: 'Encontrado: la sesión nueva comparó {file} con los requisitos.',
    en: 'Found: the new session checked {file} against the requirements.',
  },
  compared: {
    es: 'Encontrado: la pasada {last} comparó los dos archivos.',
    en: 'Found: pass {last} compared the two files.',
  },
  skimmed: {
    es: 'Se escapa: {file} se leyó por encima.',
    en: 'Missed: {file} was only skimmed.',
  },
  apart: {
    es: 'Se escapa: por separado los dos están bien, y nadie los miró juntos.',
    en: 'Missed: each is right on its own, and nobody looked at them together.',
  },
  split: {
    es: 'Se contradice: lo marca en {file} y lo aprueba en {other}.',
    en: 'It contradicts itself: marked in {file}, approved in {other}.',
  },
  assumed: {
    es: 'Se escapa: leyó {file} con atención y dio por buena su propia idea.',
    en: 'Missed: it read {file} closely and took its own idea for granted.',
  },
}

/** What each way of reviewing does, and what that leaves out. */
export const WAY_READING: Record<Way, Localized> = {
  all: {
    es: 'Una sola pasada reparte la atención entre {total} archivos: lee bien los primeros y por encima los del medio. Allí se le escapan problemas.',
    en: 'A single pass spreads its attention over {total} files: it reads the first ones well and skims the middle ones. That is where problems slip by.',
  },
  bigger: {
    es: 'En una ventana más grande cabe más texto, pero la atención se reparte igual. Los archivos del medio siguen leídos por encima.',
    en: 'A larger window holds more text, but attention is spread the same way. The files in the middle are still skimmed.',
  },
  files: {
    es: 'Cada pasada lee un solo archivo con toda su atención. Falta el problema {between}, que está entre dos archivos: ninguna pasada ve los dos.',
    en: 'Each pass gives one file its full attention. Problem {between} is still missing. It sits between two files, and no pass sees both.',
  },
  both: {
    es: 'Las primeras {total} pasadas encuentran lo que está dentro de cada archivo. La última mira cómo encajan entre sí.',
    en: 'The first {total} passes find what is inside each file. The last one looks at how they fit together.',
  },
}

export const REVIEWER_READING: Record<Reviewer, Localized> = {
  author: {
    es: 'El problema {assumed} no es de atención: la sesión recuerda por qué lo escribió así y no lo pone en duda.',
    en: 'Problem {assumed} is not about attention: the session remembers why it wrote it that way and does not question it.',
  },
  thinking: {
    es: 'Pensar más no descubre el problema {assumed}: la sesión parte del mismo historial y llega a la misma idea.',
    en: 'Thinking longer does not uncover problem {assumed}: the session starts from the same history and reaches the same idea.',
  },
  new: {
    es: 'La sesión nueva no conoce la idea del problema {assumed}: compara el código con los requisitos y la descubre.',
    en: 'The new session never saw the idea behind problem {assumed}: it checks the code against the requirements and catches it.',
  },
}

export const REVIEW_PASSES_TEXT = {
  title: {
    es: '¿Qué se le escapa a la revisión?',
    en: 'What does the review miss?',
  },
  taskPasses: {
    es: 'Elija cómo se revisa el código. Cada fila es un archivo: cuanto mejor se lee, más se ilumina.',
    en: 'Choose how the code is reviewed. Each row is a file: the more closely it is read, the more it lights up.',
  },
  taskReviewer: {
    es: 'Elija cómo se revisa el código y quién lo revisa. Cada fila es un archivo: cuanto mejor se lee, más se ilumina.',
    en: 'Choose how the code is reviewed and who reviews it. Each row is a file: the more closely it is read, the more it lights up.',
  },
  ways: { es: 'Cómo se revisa el código', en: 'How the code is reviewed' },
  reviewers: { es: 'Quién revisa el código', en: 'Who reviews the code' },

  knowsIdea: {
    es: 'Recuerda lo que pensó al escribir: «{idea}»',
    en: 'It remembers what it thought while writing: “{idea}”',
  },
  knowsNothing: {
    es: 'Recibe el código y los requisitos. No vio cómo se escribió.',
    en: 'It gets the code and the requirements. It did not see the writing.',
  },

  close: { es: 'Leído con atención', en: 'Read closely' },
  skimmed: { es: 'Leído por encima', en: 'Skimmed' },
  pass: { es: 'Una pasada', en: 'One pass' },
  foundMark: { es: 'Encontrado', en: 'Found' },
  missedMark: { es: 'Se escapa', en: 'Missed' },

  headline: {
    es: 'Encuentra {found} de {total} problemas',
    en: 'It finds {found} of {total} problems',
  },
  onePass: { es: '1 pasada', en: '1 pass' },
  filePasses: {
    es: '{passes} pasadas, una por archivo',
    en: '{passes} passes, one per file',
  },
  bothPasses: {
    es: '{passes} pasadas: {files} por archivo y 1 entre archivos',
    en: '{passes} passes: {files} per file and 1 across files',
  },

  drawing: {
    es: '{passes}. Archivos leídos con atención: {close} de {total}.',
    en: '{passes}. Files read closely: {close} of {total}.',
  },
  drawnSkimmed: { es: 'Por encima: {names}.', en: 'Skimmed: {names}.' },
  drawnFound: {
    es: 'Problemas encontrados: {numbers}.',
    en: 'Problems found: {numbers}.',
  },
  drawnMissed: { es: 'Se escapan: {numbers}.', en: 'Missed: {numbers}.' },

  goal: {
    es: 'Logre que la revisión encuentre los {total} problemas.',
    en: 'Get the review to find all {total} problems.',
  },
  simulated: {
    es: 'La atención sigue una regla fija, y los archivos y los problemas son inventados. Una revisión real puede encontrar más o menos, y cambia de una vez a otra.',
    en: 'Attention follows a fixed rule, and the files and problems are invented. A real review can find more or less, and it varies from one run to the next.',
  },
  simulatedReviewer: {
    es: 'Una sesión real a veces sí corrige su propia idea. Aquí nunca lo hace.',
    en: 'A real session sometimes does correct its own idea. Here it never does.',
  },
} satisfies Record<string, Localized>

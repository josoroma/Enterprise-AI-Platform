import type { Localized } from '@/lib/i18n/types'
import type { Frame } from '@/lib/labs/session-tree/types'

/**
 * Time goes down and each session is a row, so the same file is in the same
 * column in every session and on disk. A narrow unit is a pixel on a phone.
 */
export const FRAMES = {
  narrow: {
    width: 310,
    lanes: [12, 34],
    page: { x: 55, width: 15, height: 20 },
    right: 301,
    top: 34,
    gap: 48,
    room: 5,
    dot: 8.5,
    fontSize: 12.5,
  },
  wide: {
    width: 640,
    lanes: [20, 58],
    page: { x: 96, width: 25, height: 33 },
    right: 627,
    top: 48,
    gap: 68,
    room: 9,
    dot: 11,
    fontSize: 15,
  },
} satisfies Record<string, Frame>

/** Under 310 pixels the drawing shrinks, so its text grows. */
export const SMALL_TEXT = '@max-[19rem]:text-[14.8px]'

/** A check and a cross, drawn around their center. */
export const MARKS = {
  right: 'm-3.4 .3 2.4 2.4 4.4-5',
  wrong: 'm-2.7-2.7 5.4 5.4m0-5.4-5.4 5.4',
} as const

export const WAY_TEXT = {
  resume: { es: 'Retomar', en: 'Resume' },
  fork: { es: 'Bifurcar', en: 'Fork' },
  fresh: { es: 'Nueva con resumen', en: 'New with a summary' },
} satisfies Record<string, Localized>

/** How each way to go on is judged. */
export const COST_TEXT = {
  right: { es: 'Buena elección.', en: 'Good choice.' },
  stale: { es: 'Parte de código viejo.', en: 'It starts from old code.' },
  clutter: { es: 'Arrastra lo viejo.', en: 'It drags the old code along.' },
  mixed: { es: 'Mezcla las dos ideas.', en: 'It mixes the two ideas.' },
  extra: { es: 'Sobra una sesión.', en: 'That is one session too many.' },
  twice: {
    es: 'Paga dos veces el análisis.',
    en: 'It pays for the analysis twice.',
  },
} satisfies Record<string, Localized>

export const SESSION_TREE_TEXT = {
  title: {
    es: '¿Retomar, bifurcar o empezar otra?',
    en: 'Resume, fork or start again?',
  },
  task: {
    es: '{story} Elija cómo seguir en cada situación.',
    en: '{story} Choose how to go on in each situation.',
  },
  cases: { es: 'Situaciones', en: 'Situations' },
  ask: { es: '¿Cómo conviene seguir?', en: 'What is the best way to go on?' },
  command: { es: 'En la terminal', en: 'In the terminal' },
  tell: {
    es: 'Decirle qué archivos cambiaron',
    en: 'Say which files changed',
  },
  told: {
    es: 'Cambiaron {files}. Vuelva a leerlos.',
    en: '{files} changed. Read them again.',
  },
  more: { es: '{count} más', en: '{count} more' },
  another: { es: 'Siguiente situación', en: 'Next situation' },

  // The drawing. Each line has a label on the left and a note on the right.
  last: { es: 'al cerrarla', en: 'at closing' },
  readAll: { es: 'leyó {total}', en: 'read {total}' },
  copy: { es: 'Copia', en: 'Fork' },
  wrote: { es: 'cambió {count} archivos', en: 'changed {count} files' },
  disk: { es: 'En el disco, hoy', en: 'On disk, today' },
  diskSame: { es: 'nada cambió', en: 'nothing changed' },
  diskChanged: {
    es: 'cambiaron {count} de {total}',
    en: '{count} of {total} changed',
  },
  open: { es: 'Hoy', en: 'Today' },
  today: { es: 'hoy', en: 'today' },
  withSummary: { es: 'con resumen', en: 'with summary' },
  kept: { es: 'no relee nada', en: 're-reads none' },
  old: { es: '{count} viejos', en: '{count} out of date' },
  again: { es: 'relee {count}', en: 're-reads {count}' },
  all: { es: 'lee los {total}', en: 'reads {total}' },
  together: { es: 'A y B juntas', en: 'A and B mixed' },
  blindToB: { es: 'no ve la B', en: 'can’t see B' },
  blindToA: { es: 'no ve la A', en: 'can’t see A' },
  untouched: { es: 'como estaba', en: 'as it was' },

  drawing: {
    es: 'Árbol de sesiones. {session} leyó {total} archivos. En el disco, hoy: {disk}. {next}',
    en: 'A tree of sessions. {session} read {total} files. On disk, today: {disk}. {next}',
  },
  drawingOpen: {
    es: 'Falta elegir cómo seguir.',
    en: 'How to go on is still to be chosen.',
  },
  row: { es: '{name}: {note}.', en: '{name}: {note}.' },

  // Readings.
  startSame: {
    es: 'Cada hoja es un archivo. La sesión leyó {total}, y en el disco siguen iguales.',
    en: 'Each page is a file. The session read {total}, and on disk they are still the same.',
  },
  startChanged: {
    es: 'Cada hoja es un archivo. La sesión leyó {total}. Las hojas llenas son las {count} que ya cambiaron en el disco.',
    en: 'Each page is a file. The session read {total}. The filled pages are the {count} that have changed on disk.',
  },
  resumeSame: {
    es: 'La sesión sigue con los {total} archivos que ya había leído, y los {total} son iguales a los del disco.',
    en: 'The session goes on with the {total} files it had already read, and all {total} match the disk.',
  },
  resumeOld: {
    es: 'La sesión recuerda {count} archivos que ya no son así en el disco, y nadie se lo dijo.',
    en: 'The session remembers {count} files that are no longer like that on disk, and nobody told it.',
  },
  resumeTold: {
    es: 'Claude vuelve a leer {count} archivos y conserva {rest}. Las {count} versiones viejas siguen en la conversación.',
    en: 'Claude reads {count} files again and keeps {rest}. The {count} old versions are still in the conversation.',
  },
  resumeBoth: {
    es: 'Hay una sola conversación. Claude propone la B después de leer todo lo que pensó para la A.',
    en: 'There is only one conversation. Claude proposes B after reading everything it thought about A.',
  },
  forkSame: {
    es: 'Hay dos sesiones con la misma historia hasta hoy. Desde aquí cada una va por su lado, sobre los mismos archivos del disco.',
    en: 'There are two sessions with the same history up to today. From here each goes its own way, over the same files on disk.',
  },
  forkOld: {
    es: 'La copia empieza con toda la historia, también con los {count} archivos desactualizados.',
    en: 'The fork starts with the whole history, the {count} files that are out of date included.',
  },
  fresh: {
    es: 'La sesión nueva no trae la conversación anterior. Recibe el resumen y lee los {total} archivos como están hoy.',
    en: 'The new session does not bring the earlier conversation. It gets the summary and reads the {total} files as they are today.',
  },
  freshBoth: {
    es: 'Cada sesión nueva recibe el resumen y lee los {total} archivos por su cuenta: {twice} lecturas.',
    en: 'Each new session gets the summary and reads the {total} files on its own: {twice} reads.',
  },
  story: {
    es: '{way}. {verdict} {why} {receives}: {gets}',
    en: '{way}. {verdict} {why} {receives}: {gets}',
  },

  goal: {
    es: 'Elija bien cómo seguir en las {total} situaciones. Resueltas: {done}.',
    en: 'Choose well in all {total} situations. Solved: {done}.',
  },
  simulated: {
    es: 'El programa, los archivos y los resultados son inventados. Aquí una sesión nueva lee los {total} archivos. Claude lee los que necesita, y también puede volver a abrir uno por su cuenta.',
    en: 'The program, the files and the results are invented. Here a new session reads all {total} files. Claude reads the ones it needs, and it may also open one again on its own.',
  },
} satisfies Record<string, Localized>

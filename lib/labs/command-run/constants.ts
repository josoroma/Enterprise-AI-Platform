import type { Localized } from '@/lib/i18n/types'
import type { Status, Strip } from '@/lib/labs/command-run/types'

/** The parts of the command, in the order their problems come up. */
export const PARTS = ['start', 'output', 'context', 'limits'] as const

/** Where a run goes, in order. */
export const STATIONS = ['start', 'claude', 'script', 'pull'] as const

/** Turns of a run with no limit, when somebody looks at it the next day. */
export const ENDLESS_TURNS = 200

/** How long the job had waited when somebody looked at it. */
export const WAITED_MINUTES = 40

/**
 * The way of one run, next to its name in HTML. Its stations are in the middle
 * of four equal columns, the same ones their names have above.
 */
export const STRIPS = {
  narrow: { width: 310, height: 46 },
  wide: { width: 440, height: 50 },
} satisfies Record<string, Strip>

/**
 * The clock of turns: one mark each, so a cap and what a run needs are read on
 * the same circle.
 */
export const DIAL = { marks: 30, inner: 14.5, outer: 18.5 } as const

/** What is on the sheet the script reads, from its center. */
export const SHEETS = {
  text: { lines: 'M-10-10h20M-10-3.5h16M-10 3h20M-10 9.5h11', shape: '' },
  asked: {
    lines: 'M-10-12h20M-10 12h14',
    shape:
      'M-4-6c-3 0-2 2-2 3.500s-1 2.500-3 2.500c2 0 3 1 3 2.500s-1 3.500 2 3.500M4-6c3 0 2 2 2 3.500s1 2.500 3 2.500c-2 0-3 1-3 2.500s1 3.500-2 3.500',
  },
  envelope: {
    lines: 'M-4-6h8M-4 0h8M-4 6h5',
    shape:
      'M-8-12c-3 0-2 4-2 7s-1 5-3 5c2 0 3 2 3 5s-1 7 2 7M8-12c3 0 2 4 2 7s1 5 3 5c-2 0-3 2-3 5s1 7-2 7',
  },
  fields: {
    lines: 'M-1-9.500h11M-1 0h11M-1 9.500h11',
    shape: 'M-10-12h5v5h-5zM-10-2.500h5v5h-5zM-10 7h5v5h-5z',
  },
} as const

/** The lines of the pull request that can have a comment. */
export const PAGE_LINES = [-12, 0, 12] as const

/** A speech bubble whose point touches its line. */
export const BUBBLE =
  'M-3 0 1-1.75a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z'

/** The corner of each station for its mark. The dial keeps its right for a cap. */
export const MARK_PLACES = {
  start: { x: 20, y: -14 },
  claude: { x: -17, y: -14 },
  script: { x: 17, y: -15 },
  pull: { x: 26, y: -15 },
} as const

/** Seconds a run takes from one station to the next. */
export const BEAT = 0.3

/** The outline of a station. One nobody reached is also dashed. */
export const STATUS_STROKES: Record<Status, string> = {
  ahead: 'stroke-foreground/50 [stroke-dasharray:3_3]',
  passed: 'stroke-signal',
  good: 'stroke-success',
  bad: 'stroke-destructive',
}

/** A station changes when the run gets to it, and not before. */
export const ON_ARRIVAL = 'delay-(--delay) duration-200 motion-reduce:delay-0'

/** What a station shows comes in with the run. */
export const COMES_IN = `transition-opacity starting:opacity-0 ${ON_ARRIVAL}`

/** A phone under 19rem shrinks the drawing, so its text grows to stay at 12px. */
export const SMALL_TEXT =
  '@max-[19rem]:text-[14.7px] @[40rem]:@max-[47rem]:text-[15px]'

export const COMMAND_RUN_TEXT = {
  title: {
    es: 'Un comando sin nadie al teclado',
    en: 'A command with nobody at the keyboard',
  },
  task: {
    es: 'Elija qué lleva el comando y mire hasta dónde llega cada corrida.',
    en: 'Choose what goes in the command and watch how far each run gets.',
  },
  problems: { es: 'Los problemas', en: 'The problems' },
  question: {
    es: '¿Qué le pone al comando?',
    en: 'What do you put in the command?',
  },
  choose: {
    es: 'Elija una opción. Las tres corridas se repiten con cada cambio.',
    en: 'Choose an option. The three runs repeat with every change.',
  },
  right: { es: 'Resuelve el problema.', en: 'It solves the problem.' },
  wrong: { es: 'No lo resuelve.', en: 'It does not solve it.' },
  next: { es: 'Siguiente problema', en: 'Next problem' },
  command: { es: 'El comando', en: 'The command' },
  runs: {
    es: 'Las tres corridas con este comando',
    en: 'The three runs with this command',
  },

  // The stations.
  start: { es: 'Inicio', en: 'Start' },
  claude: { es: 'Claude', en: 'Claude' },
  script: { es: 'Script', en: 'Script' },
  pull: { es: 'Pull request', en: 'Pull request' },

  // How a run ended, under its drawing.
  waits: {
    es: '{minutes} minutos esperando a una persona.',
    en: '{minutes} minutes waiting for a person.',
  },
  cutoff: {
    es: 'Cortada a los {minutes} minutos, sin hacer nada.',
    en: 'Cut off at {minutes} minutes with nothing done.',
  },
  endless: {
    es: 'Va por {turns} vueltas y {cost}. No termina.',
    en: '{turns} turns and {cost} so far. It does not end.',
  },
  cut: {
    es: 'Cortada en la vuelta {turns}. Necesitaba {needed}.',
    en: 'Cut off at turn {turns}. It needed {needed}.',
  },
  stoppedByTurns: {
    es: 'Detenida por el tope en la vuelta {turns}.',
    en: 'Stopped by the cap at turn {turns}.',
  },
  stoppedByBudget: {
    es: 'Detenida en la vuelta {turns}: ya iba por {cost}.',
    en: 'Stopped at turn {turns}: it had reached {cost}.',
  },
  text: {
    es: 'El script recibe frases y no puede leerlas.',
    en: 'The script gets sentences it cannot read.',
  },
  asked: {
    es: 'Llega JSON entre frases. El script falla.',
    en: 'JSON arrives among sentences. The script fails.',
  },
  envelope: {
    es: 'Es JSON, pero la respuesta es un solo texto.',
    en: 'It is JSON, but the answer is one text.',
  },
  oneNew: { es: '1 comentario nuevo', en: '1 new comment' },
  manyNew: { es: '{fresh} comentarios nuevos', en: '{fresh} new comments' },
  repeats: {
    es: '{posted} y {known} repetidos.',
    en: '{posted} and {known} repeated.',
  },
  posts: {
    es: '{posted}, en su línea.',
    en: '{posted}, on the right line.',
  },
  postsNew: {
    es: '{posted}. Los otros {known} ya estaban.',
    en: '{posted}. The other {known} were already there.',
  },

  // The drawing in words.
  way: {
    es: '{name}. Pasa por: {stations}.',
    en: '{name}. It goes through: {stations}.',
  },
  turnsOf: { es: 'Claude ({turns} vueltas)', en: 'Claude ({turns} turns)' },

  // The reading.
  allWait: {
    es: 'Las tres corridas abrieron una sesión y esperan a una persona. Los formatos y los topes solo actúan con -p, así que todavía no cambian nada.',
    en: 'All three runs opened a session and are waiting for a person. The formats and the caps only work with -p, so they change nothing yet.',
  },
  allCut: {
    es: 'Las tres corridas abrieron una sesión, esperaron a una persona y se cortaron. Los formatos y los topes solo actúan con -p.',
    en: 'All three runs opened a session, waited for a person and were cut off. The formats and the caps only work with -p.',
  },
  noneGood: {
    es: 'Ninguna corrida termina bien todavía.',
    en: 'No run ends well yet.',
  },
  oneGood: {
    es: 'Con este comando termina bien una de las tres corridas.',
    en: 'With this command, one of the three runs ends well.',
  },
  twoGood: {
    es: 'Con este comando terminan bien dos de las tres corridas.',
    en: 'With this command, two of the three runs end well.',
  },
  allGood: {
    es: 'Las tres corridas terminan bien con el mismo comando.',
    en: 'All three runs end well with the same command.',
  },
  failing: { es: 'Falla {name}: {caption}', en: '{name} fails: {caption}' },

  goal: {
    es: 'Arme un comando con el que las tres corridas terminen bien.',
    en: 'Build a command that makes all three runs end well.',
  },
  hint: {
    es: 'La que no termina nunca también puede terminar bien: basta con que algo la detenga a tiempo.',
    en: 'The one that never finishes can end well too: something has to stop it in time.',
  },
  simulated: {
    es: 'Aquí no corre Claude Code. Las opciones del comando son reales; las corridas, sus vueltas y sus costos son inventados. Un paso anterior del pipeline guarda los archivos que lee cat. Sin -p, según la versión y la terminal, el comando también puede detenerse con un error o correr de todas formas.',
    en: 'Claude Code does not run here. The options of the command are real; the runs, their turns and their costs are invented. An earlier step of the pipeline saves the files that cat reads. Without -p, depending on the version and the terminal, the command can also stop with an error or run anyway.',
  },
} satisfies Record<string, Localized>

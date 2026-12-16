import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type { Frame, Mark, ThreadKind } from '@/lib/labs/prompt-tests/types'

/** Runs kept besides the published versions, the latest one included. */
export const MAX_RUNS = 8

/** The published ones of a lesson and three tries of the reader. */
export const MAX_VERSIONS = 6

/**
 * The marks of a row, beside its name in HTML. The narrow one is 184px wide on
 * a 375px page, and never under 172px, where its text is still 12px. It has
 * room for five runs, and no more, so that the names of the cases fit too.
 */
export const FRAMES = {
  narrow: {
    width: 184,
    slots: 5,
    slot: 30,
    now: 64,
    row: 44,
    radius: { now: 13, past: 8 },
    thread: 2.75,
    head: 30,
    score: 28,
    size: 62,
    bar: 38,
    barWidth: { now: 28, past: 15 },
    fontSize: 14,
    nameFontSize: 13,
    nowFontSize: 18,
  },
  wide: {
    width: 448,
    slots: 8,
    slot: 52,
    now: 84,
    row: 48,
    radius: { now: 14, past: 11 },
    thread: 3.5,
    head: 32,
    score: 32,
    size: 72,
    bar: 46,
    barWidth: { now: 40, past: 24 },
    fontSize: 14,
    nameFontSize: 14,
    nowFontSize: 20,
  },
} satisfies Record<string, Frame>

/**
 * How wide the marks are beside the names. Below 18rem, which is a very small
 * phone or one with large browser text, they have a line of their own. The wide
 * drawing starts at 38rem, so that a tablet gets it too.
 */
export const STRIP =
  'w-[min(100%,11.5rem)] @[18rem]:w-[min(60%,11.5rem)] @[38rem]:w-112'

/** Each mark has a shape of its own, besides its color. */
export const MARK_LOOKS: Record<
  Mark,
  { disc: string; icon: string; path: string }
> = {
  pass: {
    disc: 'fill-success stroke-success',
    icon: 'stroke-card',
    path: 'm-5.5 0.5 3.8 3.8L5.5-3.8',
  },
  fail: {
    disc: 'fill-card stroke-destructive',
    icon: 'stroke-destructive',
    path: 'M-4.2-4.2 4.2 4.2M4.2-4.2-4.2 4.2',
  },
  unreadable: {
    disc: 'fill-card stroke-foreground/70',
    icon: 'stroke-foreground',
    path: 'M-7 0C-4-5 4-5 7 0 4 5-4 5-7 0M-6 6 6-6',
  },
  waiting: { disc: 'fill-card stroke-foreground/50', icon: '', path: '' },
}

/** Fewer dots than this lead nowhere. */
export const MIN_LEADER = 16

/** Space between the parts of a prompt in its bar. */
export const BLOCK_GAP = 1.5

export const THREAD_LOOKS: Record<ThreadKind, string> = {
  whole: 'stroke-success',
  broken: 'stroke-success',
  fixed: 'stroke-success',
  none: 'stroke-foreground/35',
}

/** In seconds, as Motion takes it. */
export const MOVE_TRANSITION: Transition = { duration: 0.35, ease: 'easeOut' }
export const TURN_SECONDS = { each: 0.06, length: 0.22 }

/** Words that only say a change is on, which its switch already shows. */
export const PLAIN_ON = ['Incluido', 'Incluida', 'Included']

export const PROMPT_TESTS_TEXT = {
  title: { es: 'Los mismos casos, otra vez', en: 'The same cases, again' },
  task: {
    es: 'Cambie el prompt, corra los casos y compare con la corrida anterior.',
    en: 'Change the prompt, run the cases and compare with the run before.',
  },

  runs: { es: 'Corrida', en: 'Run' },
  uses: { es: 'La aplicación usa', en: 'The application uses' },
  version: { es: 'v{n}', en: 'v{n}' },
  draft: { es: 'Borrador', en: 'Draft' },
  passing: { es: 'Pasan', en: 'Pass' },
  size: { es: 'Tokens del prompt', en: 'Tokens in the prompt' },
  sizeVersions: {
    es: 'Tokens de las instrucciones',
    en: 'Tokens in the instructions',
  },

  pass: { es: 'Pasa', en: 'Passes' },
  fail: { es: 'Falla', en: 'Fails' },
  unreadable: {
    es: 'Acierta, pero no se puede leer',
    en: 'Right, but it can’t be read',
  },
  waiting: { es: 'Sin correr', en: 'Not run yet' },
  fixed: { es: 'Se arregló', en: 'Fixed' },
  broken: { es: 'Se rompió', en: 'Broken' },

  answer: { es: 'Respondió:', en: 'It answered:' },
  answerBefore: {
    es: 'En la última corrida respondió:',
    en: 'In the last run it answered:',
  },
  answerAmong: {
    es: 'Entre lo que escribió está:',
    en: 'Somewhere in what it wrote:',
  },
  answerAmongBefore: {
    es: 'En la última corrida, entre lo que escribió estaba:',
    en: 'In the last run, somewhere in what it wrote:',
  },
  expected: { es: 'Se esperaba:', en: 'Expected:' },

  run: { es: 'Correr los casos', en: 'Run the cases' },
  publish: { es: 'Publicar como v{n}', en: 'Publish as v{n}' },
  yours: { es: 'Publicada por usted', en: 'Published by you' },
  leaveOut: { es: 'No incluir', en: 'Leave out' },
  choice: { es: '{label}: {option}', en: '{label}: {option}' },

  prompt: { es: 'El prompt', en: 'The prompt' },
  draftPrompt: { es: 'El borrador', en: 'The draft' },
  tokens: { es: '{n} tokens', en: '{n} tokens' },
  perDay: {
    es: 'Con {n} mensajes al día: {tokens} tokens.',
    en: 'With {n} messages a day: {tokens} tokens.',
  },

  goal: {
    es: 'Haga que pasen los {total} casos.',
    en: 'Make all {total} cases pass.',
  },
  goalVersions: {
    es: 'Deje la aplicación en una versión que cumpla esto: «{wanted}».',
    en: 'Leave the application on a version that achieves this: “{wanted}”.',
  },
  toPublish: {
    es: 'El borrador ya lo cumple. Falta publicarlo.',
    en: 'The draft already does it. It still has to be published.',
  },
  toUse: {
    es: 'La versión {n} ya lo cumple. Falta que la aplicación la use.',
    en: 'Version {n} already does it. The application still has to use it.',
  },
  noRoom: {
    es: 'Aquí caben {n} versiones. Para publicar otra, empiece de nuevo.',
    en: 'There is room for {n} versions here. To publish another, start over.',
  },

  quoted: { es: '«{text}»', en: '“{text}”' },
  and: { es: ' y ', en: ' and ' },
  someCases: { es: '{n} casos', en: '{n} cases' },

  copyOf: {
    es: 'El borrador es una copia de la versión {n}.',
    en: 'The draft is a copy of version {n}.',
  },
  passCount: {
    es: 'Casos que pasan: {n} de {total}.',
    en: 'Cases that pass: {n} of {total}.',
  },
  openFailing: {
    es: 'Abra cada caso que falla para ver por qué.',
    en: 'Open each failing case to see why.',
  },
  edited: {
    es: '{prompt} pasó de {a} a {b} tokens.',
    en: '{prompt} went from {a} to {b} tokens.',
  },
  editedLike: {
    es: '{prompt} pasó de {a} a {b} tokens y quedó igual que la versión {n}.',
    en: '{prompt} went from {a} to {b} tokens and is now the same as version {n}.',
  },
  editedSameSize: { es: '{prompt} cambió.', en: '{prompt} changed.' },
  unknown: {
    es: 'Todavía no se sabe qué arregla ni qué rompe.',
    en: 'Nobody knows yet what it fixes or breaks.',
  },
  stillUses: {
    es: 'La aplicación sigue con la versión {n}.',
    en: 'The application is still on version {n}.',
  },
  better: {
    es: 'Este cambio arregló {fixed} sin romper ningún otro caso. {prompt} pasó de {a} a {b} tokens.',
    en: 'This change fixed {fixed} without breaking any other case. {prompt} went from {a} to {b} tokens.',
  },
  mixed: {
    es: 'Este cambio arregló {fixed}, pero rompió {broken}. Un solo caso de prueba no mostraría las dos cosas.',
    en: 'This change fixed {fixed}, but it broke {broken}. A single test case would not show both.',
  },
  worse: {
    es: 'Este cambio no arregló ningún caso y rompió {broken}. Un solo caso de prueba podría no mostrarlo.',
    en: 'This change fixed no cases and broke {broken}. A single test case might not show it.',
  },
  unusable: {
    es: 'El modelo acertó en {n} de {total} casos, pero ninguna respuesta se puede usar. {problem}',
    en: 'The model got {n} of {total} cases right, but none of the answers can be used. {problem}',
  },
  noEffect: {
    es: '{change} sumó {n} tokens y no cambió ningún resultado.',
    en: '{change} added {n} tokens and changed no result.',
  },
  noEffectMore: {
    es: 'Ningún resultado cambió. {prompt} creció de {a} a {b} tokens.',
    en: 'No result changed. {prompt} grew from {a} to {b} tokens.',
  },
  noEffectLess: {
    es: 'Ningún resultado cambió. {prompt} bajó de {a} a {b} tokens.',
    en: 'No result changed. {prompt} went down from {a} to {b} tokens.',
  },
  noEffectSame: {
    es: 'Ningún resultado cambió.',
    en: 'No result changed.',
  },
  likeVersion: {
    es: 'El borrador quedó igual que la versión {n}.',
    en: 'The draft is now the same as version {n}.',
  },
  published: {
    es: 'La versión {n} es una copia del borrador y ya no cambia.',
    en: 'Version {n} is a copy of the draft and no longer changes.',
  },
  wentBack: {
    es: 'La aplicación volvió a la versión {n}, que pasa {passing} de {total} casos. El borrador sigue aquí.',
    en: 'The application is back on version {n}, which passes {passing} of {total} cases. The draft is still here.',
  },
  wentOn: {
    es: 'La aplicación usa ahora la versión {n}, que pasa {passing} de {total} casos.',
    en: 'The application now uses version {n}, which passes {passing} of {total} cases.',
  },

  drawing: {
    es: 'Corridas, de la primera a la última. {runs}',
    en: 'Runs, from first to last. {runs}',
  },
  drawnRun: {
    es: '{label}: {tokens} tokens, pasa {n} de {total} casos{failing}.',
    en: '{label}: {tokens} tokens, passes {n} of {total} cases{failing}.',
  },
  drawnFailing: {
    es: ', no pasa: {cases}',
    en: ', does not pass: {cases}',
  },
  drawnWaiting: {
    es: '{label}: {tokens} tokens, sin correr.',
    en: '{label}: {tokens} tokens, not run yet.',
  },
  drawnLive: {
    es: 'La aplicación usa la versión {n}.',
    en: 'The application uses version {n}.',
  },
  runNumber: { es: 'Corrida {n}', en: 'Run {n}' },

  simulated: {
    es: 'Los resultados salen de reglas escritas para esta lección, y los tokens son aproximados. Un modelo real puede fallar en un caso que ayer pasó, así que conviene correr cada uno varias veces.',
    en: 'The results come from rules written for this lesson, and the tokens are approximate. A real model can fail a case that passed yesterday, so it helps to run each one several times.',
  },
} satisfies Record<string, Localized>

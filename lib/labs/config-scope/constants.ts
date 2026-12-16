import type { Localized } from '@/lib/i18n/types'
import type { Arrival, Frame } from '@/lib/labs/config-scope/types'

/** The value of "no paths" in its control, where `null` cannot be one. */
export const NO_PATHS = 'none'

/**
 * A unit is about a pixel. The tiny one is for a window 320px wide, where the
 * narrow one would shrink its text under 12px and its rows under 44px. The wide
 * one takes over at 38rem, so that a tablet gets it too.
 */
export const FRAMES = {
  tiny: {
    width: 264,
    files: 238,
    sessions: { x: 1, width: 237, height: 44, gap: 6 },
    isStacked: true,
    lane: { x: 244, gap: 5 },
    region: { head: 23, foot: 6, gap: 9 },
    row: { height: 46, gap: 8, indent: 8, inset: 4 },
    line: { port: 19, first: 46, step: 17 },
    sheet: { width: 20, height: 25, gap: 4 },
    fontSize: 12.6,
    nameSize: 13.5,
  },
  narrow: {
    width: 310,
    files: 278,
    sessions: { x: 1, width: 277, height: 42, gap: 6 },
    isStacked: true,
    lane: { x: 285, gap: 6 },
    region: { head: 23, foot: 6, gap: 9 },
    row: { height: 45, gap: 8, indent: 20, inset: 4 },
    line: { port: 19, first: 46, step: 17 },
    sheet: { width: 21, height: 26, gap: 5 },
    fontSize: 12.5,
    nameSize: 13.5,
  },
  wide: {
    width: 640,
    files: 288,
    sessions: { x: 366, width: 273, height: 0, gap: 9 },
    isStacked: false,
    lane: { x: 302, gap: 16 },
    region: { head: 25, foot: 7, gap: 12 },
    row: { height: 46, gap: 8, indent: 22, inset: 5 },
    line: { port: 19, first: 46, step: 17 },
    sheet: { width: 22, height: 27, gap: 5 },
    fontSize: 13,
    nameSize: 14,
  },
} satisfies Record<string, Frame>

/** The room of the longest answer on a phone, so that nothing jumps. */
export const SHORT_VERDICT =
  'min-h-27 text-[0.9375rem] leading-[1.4] text-pretty @[38rem]:hidden'

/** How long each part of a move takes: the card, its line, its copies. */
export const SECONDS = { fly: 0.35, wire: 0.3, run: 0.6, mark: 0.22 } as const

export const CHECK_PATH = 'M-2.9 .2 -.9 2.3 3.1 -2.2'
export const CROSS_PATH = 'M-2.4-2.4 2.4 2.4M2.4-2.4-2.4 2.4'
/** The sign a terminal waits with. */
export const PROMPT_PATH = 'M-2.5-4 2 0-2.5 4'

/** Each state has a line or a badge of its own, besides its color. */
export const MARK_LOOKS = {
  right: {
    paper: 'fill-success/15 stroke-success',
    number: 'fill-foreground',
    badge: 'fill-success stroke-card',
  },
  missing: {
    paper: 'fill-card stroke-destructive',
    number: 'fill-foreground',
    badge: null,
  },
  extra: {
    paper: 'fill-card stroke-destructive',
    number: 'fill-foreground',
    badge: 'fill-destructive stroke-card',
  },
  leaked: {
    paper: 'fill-destructive stroke-destructive',
    number: 'fill-background',
    badge: 'fill-destructive stroke-card',
  },
} satisfies Record<
  Exclude<Arrival, 'none'>,
  { paper: string; number: string; badge: string | null }
>

export const CONFIG_SCOPE_TEXT = {
  title: {
    es: 'Dónde se escribe y a quién le llega',
    en: 'Where it’s written and who gets it',
  },
  task: {
    es: 'Elija una tarjeta y toque el archivo donde la escribiría. Las líneas muestran qué sesiones la cargan.',
    en: 'Choose a card and press the file where you would write it. The lines show which sessions load it.',
  },
  cards: { es: 'Tarjeta', en: 'Card' },
  card: { es: '{n}. {text}', en: '{n}. {text}' },

  home: { es: 'Computadora de {owner}', en: '{owner}’s computer' },
  homeNote: { es: 'sin git', en: 'not in git' },
  repository: { es: 'Repositorio', en: 'Repository' },
  repositoryNote: {
    es: 'git lo lleva a todos',
    en: 'git takes it to everyone',
  },
  machine: { es: 'Variable de entorno', en: 'Environment variable' },
  machineNote: { es: 'en cada computadora', en: 'on each computer' },
  sessions: { es: 'Sesiones de Claude Code', en: 'Claude Code sessions' },
  noPaths: { es: 'sin paths', en: 'no paths' },
  rulesHint: {
    es: 'un archivo por tarjeta',
    en: 'one file for each card',
  },
  tokens: { es: '{n} tokens', en: '{n} tokens' },

  right: { es: 'Llega y hace falta', en: 'Gets there, needed' },
  missing: { es: 'Hace falta y no llega', en: 'Needed, doesn’t get there' },
  extra: { es: 'Llega y sobra', en: 'Gets there, not needed' },
  leaked: { es: 'Secreto copiado por git', en: 'Secret copied by git' },

  paths: {
    es: 'Patrón de {file} (paths)',
    en: 'Pattern in {file} (paths)',
  },
  noPathsOption: { es: 'Sin paths', en: 'No paths' },

  goalPeople: {
    es: 'Haga que cada tarjeta llegue a quien la necesita, y a nadie más.',
    en: 'Get every card to the sessions that need it, and to no others.',
  },
  goalFiles: {
    es: 'Haga que cada tarjeta se cargue solo en las sesiones donde hace falta.',
    en: 'Make every card load only in the sessions that need it.',
  },

  peopleRight: {
    es: 'La tarjeta {n} llega a quien la necesita: {who}.',
    en: 'Card {n} reaches the ones who need it: {who}.',
  },
  peopleMissingOne: {
    es: 'La tarjeta {n} le hace falta a {who}.',
    en: '{who} needs card {n} and doesn’t get it.',
  },
  peopleMissingMany: {
    es: 'La tarjeta {n} les hace falta a {who}.',
    en: '{who} need card {n} and don’t get it.',
  },
  peopleExtraOne: {
    es: 'La tarjeta {n} le sobra a {who}.',
    en: '{who} gets card {n} without needing it.',
  },
  peopleExtraMany: {
    es: 'La tarjeta {n} les sobra a {who}.',
    en: '{who} get card {n} without needing it.',
  },
  alsoExtraOne: {
    es: 'Le sobra a {who}.',
    en: '{who} gets it without needing it.',
  },
  alsoExtraMany: {
    es: 'Les sobra a {who}.',
    en: '{who} get it without needing it.',
  },
  peopleLeaked: {
    es: 'El token está en el archivo que reciben {who}.',
    en: 'The token is in the file that {who} receive.',
  },
  filesRight: {
    es: 'La tarjeta {n} se carga donde hace falta: {who}.',
    en: 'Card {n} loads where it’s needed: {who}.',
  },
  filesMissing: {
    es: 'La tarjeta {n} falta al trabajar con {who}.',
    en: 'Card {n} is missing when Claude works with {who}.',
  },
  filesExtra: {
    es: 'La tarjeta {n} sobra al trabajar con {who}.',
    en: 'Card {n} isn’t needed when Claude works with {who}.',
  },
  alsoFilesExtra: {
    es: 'Sobra al trabajar con {who}.',
    en: 'It isn’t needed when Claude works with {who}.',
  },

  file: { es: '{path}. {region}. {cards}', en: '{path}. {region}. {cards}' },
  fileEmpty: { es: 'Sin tarjetas.', en: 'No cards.' },
  fileCards: { es: 'Tarjetas: {cards}.', en: 'Cards: {cards}.' },
  drawing: {
    es: 'Archivos y lo que carga cada sesión. {sessions}',
    en: 'Files and what each session loads. {sessions}',
  },
  drawnSession: { es: '{name}: {parts}.', en: '{name}: {parts}.' },
  drawnRight: { es: 'tiene {cards}', en: 'has {cards}' },
  drawnMissing: {
    es: 'necesita y no tiene {cards}',
    en: 'needs but doesn’t have {cards}',
  },
  drawnExtra: {
    es: 'tiene y no necesita {cards}',
    en: 'has but doesn’t need {cards}',
  },
  drawnLeaked: {
    es: 'recibe por git el secreto {cards}',
    en: 'gets the secret {cards} through git',
  },
  drawnNothing: { es: 'nada', en: 'nothing' },
} satisfies Record<string, Localized>

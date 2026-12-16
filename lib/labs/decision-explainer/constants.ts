import type { Localized } from '@/lib/i18n/types'
import type {
  Frame,
  FrameSize,
  Reasons,
} from '@/lib/labs/decision-explainer/types'

export const REASONS = [
  'none',
  'exact',
  'approximate',
] as const satisfies readonly Reasons[]

/** Changes made blind before the lab says to open the reasons. */
export const MANY_TRIES = 3

/**
 * How far an outside tool can be from the points of a fact, up or down, as a
 * share of them. It is never less than one point, or a range would be a number.
 */
export const GUESS = { share: 0.4, least: 1 } as const

/**
 * The names of the facts are outside the box, against the wire that takes them
 * in. The small drawing is for a 320px page, so its text stays at 12px.
 */
export const FRAMES: Record<FrameSize, Frame> = {
  small: {
    width: 254,
    names: 108,
    characters: 18,
    showsBefore: false,
    box: 123,
    row: 48,
    bar: 16,
    guessRoom: 0,
    fontSize: 12.5,
  },
  narrow: {
    width: 310,
    names: 126,
    characters: 20,
    showsBefore: true,
    box: 143,
    row: 46,
    bar: 17,
    guessRoom: 0,
    fontSize: 12.5,
  },
  wide: {
    width: 640,
    names: 250,
    characters: 40,
    showsBefore: true,
    box: 270,
    row: 35,
    bar: 18,
    guessRoom: 92,
    fontSize: 13,
  },
}

export const DRAWING = {
  /** The outline of the box, which has to fit inside the drawing. */
  wall: 3,
  /** Room between the wall and what is inside the box. */
  inset: 12,
  /** Where the box says what counts as enough. */
  header: 28,
  /** Where the box adds everything up. */
  foot: 64,
  /** The paper that comes out with the answer, with its torn edge. */
  slip: 40,
  tear: 4,
  leading: 14.5,
  nameLines: 3,
  /** Between a bar and its points. */
  gap: 6,
  /** The least that is left between a text and the wall. */
  margin: 2,
  /** The round corners of the box. The paper comes out between them. */
  corner: 10,
  /** The point of a bar that says which way it goes. */
  tip: 6,
  /** The sign and the margins of the paper, beside its text. */
  stamp: 40,
  /** Seconds between one bar and the next when the box opens. */
  beat: 0.08,
  /** Seconds the doors take. */
  doors: 0.3,
} as const

/**
 * The share of the font size a character takes, measured in the browser. A
 * digit and a sign are wider than a letter, and the points are made of them.
 */
export const CHARACTER = { digit: 0.63, space: 0.25, letter: 0.56 } as const

/** A check and a cross, drawn around their center. */
export const MARKS = {
  yes: 'm-4.5 .5 3 3 6-7',
  no: 'm-3.5-3.5 7 7m0-7-7 7',
} as const

export const REASON_NAMES: Record<Reasons, Localized> = {
  none: { es: 'Ninguna', en: 'None' },
  exact: { es: 'Exactas', en: 'Exact' },
  approximate: { es: 'Aproximadas', en: 'Approximate' },
}

export const DECISION_EXPLAINER_TEXT = {
  title: { es: '¿Por qué dijo que no?', en: 'Why did it say no?' },
  task: {
    es: 'Cambie los datos que pueda hasta que la decisión sea otra. Después active las razones.',
    en: 'Change what you can until the decision changes. Then turn on the reasons.',
  },
  reasons: { es: 'Razones', en: 'Reasons' },
  back: { es: 'Volver al caso', en: 'Back to the case' },
  fixed: {
    es: 'Datos que no se pueden cambiar',
    en: 'Facts that cannot be changed',
  },
  yes: { es: 'Sí', en: 'Yes' },
  no: { es: 'No', en: 'No' },

  // In the drawing.
  model: { es: 'Modelo', en: 'Model' },
  enough: {
    es: '{outcome} desde {threshold}',
    en: '{threshold} or more: {outcome}',
  },
  fromOutside: { es: 'Visto desde afuera', en: 'Seen from outside' },
  sum: { es: 'Suma', en: 'Total' },
  decision: { es: 'Decisión', en: 'Decision' },
  short: { es: 'Faltan {points}', en: '{points} short' },
  shortByOne: { es: 'Falta 1', en: '1 short' },
  unknown: { es: 'No se puede saber', en: 'Cannot be known' },
  zeroOf: { es: '0 de {points}', en: '0 of {points}' },
  range: { es: '{from} a {to}', en: '{from} to {to}' },

  // What the drawing says to someone who does not see it.
  closedBox: {
    es: 'Un modelo cerrado recibe estos datos: {facts}. Solo sale la respuesta: {outcome}.',
    en: 'A closed model takes in these facts: {facts}. Only the answer comes out: {outcome}.',
  },
  openBox: {
    es: 'El modelo abierto, con los puntos de cada dato: {facts}. Suma: {score}. {enough}. Decisión: {outcome}.',
    en: 'The open model, with the points for each fact: {facts}. Total: {score}. {enough}. Decision: {outcome}.',
  },
  scannedBox: {
    es: 'El modelo está cerrado. Puntos de cada dato, vistos desde afuera: {facts}. La suma no se puede saber. Decisión: {outcome}.',
    en: 'The model is closed. Points for each fact, seen from outside: {facts}. The total cannot be known. Decision: {outcome}.',
  },
  fact: { es: '{label}, {value}', en: '{label}, {value}' },
  factWithPoints: {
    es: '{label}, {value}: {points}',
    en: '{label}, {value}: {points}',
  },

  // What the reader is seeing.
  closed: {
    es: 'La respuesta es «{outcome}». Nadie le dice cuánto pesó cada dato, así que solo puede ir probando.',
    en: 'The answer is “{outcome}”. Nobody says how much each fact weighed, so all you can do is try one change after another.',
  },
  noEffect: {
    es: 'La respuesta sigue siendo «{outcome}». Sin razones no hay cómo saber si estuvo cerca.',
    en: 'The answer is still “{outcome}”. Without reasons there is no way to know whether it was close.',
  },
  manyTries: {
    es: 'La respuesta sigue siendo «{outcome}». Van {tries} cambios y nadie le ha dicho por qué. Active las razones.',
    en: 'The answer is still “{outcome}”. That makes {tries} changes, and nobody has told you why. Turn on the reasons.',
  },
  luckyOne: {
    es: 'Ahora la respuesta es «{outcome}». Bastó un cambio, pero nadie le dice por qué ese.',
    en: 'Now the answer is “{outcome}”. One change was enough, but nobody says why that one.',
  },
  luckyMany: {
    es: 'Ahora la respuesta es «{outcome}». Cambió {changed} datos, y sin razones no hay cómo saber si alguno estaba mal.',
    en: 'Now the answer is “{outcome}”. You changed {changed} facts, and without reasons there is no way to know whether any of them was wrong.',
  },
  exact: {
    es: 'La suma da {score} puntos y hacen falta {threshold}. El dato que más puntos pierde es «{input}».',
    en: 'The total is {score} points, short of the {threshold} needed. The most points are lost on “{input}”.',
  },
  passed: {
    es: 'Con {score} puntos, la respuesta es «{outcome}».',
    en: 'With {score} points, the answer is “{outcome}”.',
  },
  changedOne: {
    es: 'Cambió un solo dato: «{input}».',
    en: 'You changed a single fact: “{input}”.',
  },
  changedMany: {
    es: 'Cambió {changed} datos.',
    en: 'You changed {changed} facts.',
  },
  goalWantsOne: {
    es: 'Cambió {changed} datos, pero el reto pide uno solo.',
    en: 'You changed {changed} facts, but the challenge asks for only one.',
  },
  answer: {
    es: 'La respuesta es «{outcome}».',
    en: 'The answer is “{outcome}”.',
  },
  approximate: {
    es: 'Desde afuera, una herramienta puede decir qué datos pesaron más y cuáles menos, pero no los puntos exactos de cada uno.',
    en: 'From outside, a tool can tell which facts weighed more and which less, but not the exact points for each one.',
  },
  adds: {
    es: 'Desde afuera, una herramienta puede decir que «{input}» suma entre {from} y {to} puntos, pero no el número exacto.',
    en: 'From outside, a tool can tell that “{input}” adds between {from} and {to} points, but not the exact number.',
  },
  takesAway: {
    es: 'Desde afuera, una herramienta puede decir que «{input}» resta entre {from} y {to} puntos, pero no el número exacto.',
    en: 'From outside, a tool can tell that “{input}” takes away between {from} and {to} points, but not the exact number.',
  },
  goal: {
    es: 'Active las razones y cambie la decisión corrigiendo un solo dato.',
    en: 'Turn on the reasons and change the decision by correcting a single fact.',
  },
  simulated: {
    es: 'Las reglas y los puntos son inventados. Muchos modelos reales no se dejan escribir como una suma, y por eso sus explicaciones son aproximadas. Aquí, cada rango contiene los puntos exactos. Con un modelo real, la aproximación puede fallar. Cambiar los datos es parte del ejercicio: en un caso de verdad solo se corrige lo que está mal.',
    en: 'The rules and points are invented. Many real models cannot be written as a sum, which is why their explanations are approximate. Here, every range contains the exact points. With a real model, the approximation can miss. Changing the facts is part of the exercise: in a real case, you only correct what is wrong.',
  },
} satisfies Record<string, Localized>

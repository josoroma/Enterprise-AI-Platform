import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type {
  Frame,
  Shape,
  Status,
  Verdict,
} from '@/lib/labs/dataset-curator/types'

export const DATASET_CURATOR_TEXT = {
  title: { es: 'Los ejemplos que enseñan', en: 'The examples that teach' },
  task: {
    es: 'Revise los ejemplos, entrene el modelo y mire cómo contesta las pruebas.',
    en: 'Review the examples, train the model and see how it answers the tests.',
  },

  exampleOf: { es: 'Ejemplo {at} de {total}', en: 'Example {at} of {total}' },
  previous: { es: 'Ejemplo anterior', en: 'Previous example' },
  next: { es: 'Ejemplo siguiente', en: 'Next example' },
  question: { es: 'Pregunta', en: 'Question' },
  answer: { es: 'Respuesta', en: 'Answer' },
  ask: {
    es: '¿Qué hace con este ejemplo?',
    en: 'What do you do with this example?',
  },
  keep: { es: 'Dejar', en: 'Keep' },
  fix: { es: 'Corregir', en: 'Fix' },
  remove: { es: 'Quitar', en: 'Remove' },
  later: {
    es: 'El motivo aparece cuando usted decide.',
    en: 'The reason appears once you decide.',
  },

  legend: {
    es: 'En cada columna: misma forma, misma respuesta.',
    en: 'In each column: same shape, same answer.',
  },
  examples: { es: 'Ejemplos', en: 'Examples' },
  piles: { es: 'Ejemplos de cada tema.', en: 'Examples for each topic.' },
  tile: { es: 'Ejemplo {n}, {topic}.', en: 'Example {n}, {topic}.' },
  sameOne: {
    es: 'Enseña lo mismo que el ejemplo {list}.',
    en: 'It teaches the same thing as example {list}.',
  },
  sameMany: {
    es: 'Enseña lo mismo que los ejemplos {list}.',
    en: 'It teaches the same thing as examples {list}.',
  },
  alone: {
    es: 'Ningún otro ejemplo de {topic} enseña esto.',
    en: 'No other example for {topic} teaches this.',
  },

  model: { es: 'Modelo ajustado', en: 'Tuned model' },
  trainedOn: {
    es: 'Ejemplos que vio: {n}',
    en: 'Examples it has seen: {n}',
  },
  pending: { es: 'Cambios pendientes: {n}', en: 'Pending changes: {n}' },
  train: {
    es: 'Entrenar con estos ejemplos',
    en: 'Train with these examples',
  },
  learned: {
    es: 'Lo que vio el modelo en cada tema.',
    en: 'What the model saw for each topic.',
  },
  against: { es: ' contra ', en: ' against ' },

  right: { es: 'Correcta', en: 'Right' },
  wrong: { es: 'Equivocada', en: 'Wrong' },
  guess: { es: 'Adivinada', en: 'Guessed' },
  changed: { es: 'cambió', en: 'changed' },
  noTest: { es: 'Sin prueba', en: 'No test' },

  start: {
    es: 'Con los {n} ejemplos tal como llegaron, el modelo acierta {right} de {total} pruebas.',
    en: 'With the {n} examples as they came, the model gets {right} of {total} tests right.',
  },
  opened: { es: 'Ejemplo {n}.', en: 'Example {n}.' },
  score: {
    es: 'Ahora acierta {right} de {total}.',
    en: 'Now it gets {right} of {total} right.',
  },
  sameScore: {
    es: 'Sigue acertando {right} de {total}.',
    en: 'It still gets {right} of {total} right.',
  },
  noChange: {
    es: 'Sigue acertando {right} de {total} y ninguna respuesta cambió.',
    en: 'It still gets {right} of {total} right, and no answer changed.',
  },
  changedOne: {
    es: 'Cambió la respuesta de {topics}, porque sus ejemplos ya no son los mismos.',
    en: 'The answer for {topics} changed because its examples are no longer the same.',
  },
  changedMany: {
    es: 'Cambiaron las respuestas de {topics}, porque sus ejemplos ya no son los mismos.',
    en: 'The answers for {topics} changed because their examples are no longer the same.',
  },
  noneLeft: {
    es: 'En {topics} no quedó ningún ejemplo, así que el modelo adivina.',
    en: 'There are no examples left for {topics}, so the model guesses.',
  },
  tie: {
    es: 'En {topics} los ejemplos se contradicen: ninguna respuesta gana y el modelo adivina.',
    en: 'On {topics}, the examples contradict each other: no answer wins, and the model guesses.',
  },
  personal: {
    es: 'El modelo vio datos personales y podría repetirlos. Vuelva al ejemplo {n}, cambie su decisión y entrene otra vez.',
    en: 'The model has seen personal data and could repeat it. Go back to example {n}, change your decision and train again.',
  },
  problems: {
    es: 'Quedan problemas que las pruebas no muestran. Ejemplos por corregir o quitar: {n}.',
    en: 'There are still problems that the tests do not show. Examples to fix or remove: {n}.',
  },

  goal: {
    es: 'Logre que el modelo acierte las {n} pruebas, sin datos personales ni ejemplos con problemas.',
    en: 'Get the model to answer the {n} tests correctly, with no personal data and no examples with problems.',
  },
  simulated: {
    es: 'En cada tema, este modelo repite lo que enseña la mayoría de los ejemplos. Un ajuste fino real cambia los pesos del modelo, usa cientos de ejemplos o más y no se deja predecir así.',
    en: 'On each topic, this model repeats what most of the examples teach. Real fine-tuning changes the model’s weights, uses hundreds of examples or more and cannot be predicted like this.',
  },
} satisfies Record<string, Localized>

/** How an example stands, for its name and for what the reading says first. */
export const STATUS_TEXT = {
  new: { es: 'Sin decidir.', en: 'Not decided.' },
  kept: { es: 'Se queda.', en: 'Kept.' },
  flagged: { es: 'Se queda, con un problema.', en: 'Kept, with a problem.' },
  fixed: { es: 'Corregido.', en: 'Fixed.' },
  removed: { es: 'Quitado.', en: 'Removed.' },
} satisfies Record<Status, Localized>

/** Told apart by their outline, so they work without color. */
export const SHAPES: readonly Shape[] = ['circle', 'square', 'diamond']

/** The narrow drawing is 270px wide in a window of 320px, so 14 is 12px. */
export const FRAMES = {
  narrow: {
    size: 'narrow',
    width: 310,
    hit: 51,
    gap: 9.5,
    radius: 21,
    numberSize: 16,
    label: { size: 13.6, leading: 16, lines: 2, gap: 5, apart: 4 },
    lane: { gap: 5, pad: 6, corner: 12 },
    strip: { height: 30, radius: 5.5, step: 13, clash: 37 },
    bubble: { width: 47, height: 34, tail: 8, inset: 3 },
  },
  wide: {
    size: 'wide',
    width: 640,
    hit: 49,
    gap: 9,
    radius: 20,
    numberSize: 15,
    label: { size: 14, leading: 16, lines: 2, gap: 6, apart: 4 },
    lane: { gap: 8, pad: 7, corner: 14 },
    strip: { height: 32, radius: 6, step: 15, clash: 42 },
    bubble: { width: 58, height: 34, tail: 9, inset: 3 },
  },
} satisfies Record<string, Frame>

/** A diamond is the square, turned and a little smaller. */
export const SHAPE_LOOKS: Record<
  Shape,
  { corner: number; rotate: number; scale: number }
> = {
  circle: { corner: 1, rotate: 0, scale: 1 },
  square: { corner: 0.22, rotate: 0, scale: 0.96 },
  diamond: { corner: 0.2, rotate: 45, scale: 0.8 },
}

type TileLook = { shape: string; number: string }

export const TILE_LOOKS: Record<Status, TileLook> = {
  new: {
    shape: 'fill-card stroke-foreground/60',
    number: 'fill-foreground',
  },
  kept: {
    shape: 'fill-card stroke-signal stroke-[2.5]',
    number: 'fill-foreground',
  },
  fixed: {
    shape: 'fill-card stroke-signal stroke-[2.5]',
    number: 'fill-foreground',
  },
  flagged: {
    shape: 'fill-card stroke-destructive stroke-[2.5]',
    number: 'fill-foreground',
  },
  removed: {
    shape: 'fill-transparent stroke-foreground/60 [stroke-dasharray:4_4]',
    number: 'fill-foreground/70',
  },
}

/** The example open above the drawing. */
export const OPEN_LOOKS: Record<Status, TileLook> = {
  new: { shape: 'fill-signal stroke-signal', number: 'fill-background' },
  kept: { shape: 'fill-signal stroke-signal', number: 'fill-background' },
  fixed: { shape: 'fill-signal stroke-signal', number: 'fill-background' },
  flagged: { shape: 'fill-signal stroke-signal', number: 'fill-background' },
  removed: {
    shape: 'fill-signal/12 stroke-signal stroke-[2.5] [stroke-dasharray:4_4]',
    number: 'fill-foreground',
  },
}

/** On the corner of a tile: a pencil, and an exclamation mark. */
export const BADGES: Partial<
  Record<Status, { path: string; weight: number; look: string }>
> = {
  fixed: {
    path: 'M-3.6 3.6l.8-2.9 4.6-4.6 2.1 2.1-4.6 4.6z',
    weight: 1.4,
    look: 'fill-signal',
  },
  flagged: { path: 'M0-4V.6M0 3.9v.1', weight: 2.2, look: 'fill-destructive' },
}

export const VERDICT_LOOKS: Record<
  Verdict,
  { path: string; bubble: string; mark: string }
> = {
  right: {
    path: 'M-6 .5-1.8 4.6 6-4.6',
    bubble: 'fill-card stroke-success',
    mark: 'stroke-success',
  },
  wrong: {
    path: 'M-5-5 5 5M5-5-5 5',
    bubble: 'fill-card stroke-destructive',
    mark: 'stroke-destructive',
  },
  guess: {
    path: 'M-4.2-3.4a4.3 4.3 0 1 1 6.2 3.8q-2 1-2 2.9M0 7.4v.1',
    bubble: 'fill-card stroke-foreground/60 [stroke-dasharray:4_4]',
    mark: 'stroke-foreground',
  },
}

/** Two arrows, one on each side, that push against each other. */
export const CLASH_PATH = 'M-10.5 0h8.5M-5-3l3 3-3 3M10.5 0h-8.5M5-3l-3 3 3 3'

export const COLUMN_GRIDS: Record<number, string> = {
  3: '@xl:grid-cols-3',
  4: '@xl:grid-cols-4',
  5: '@xl:grid-cols-5',
}

export const MOVE_TRANSITION: Transition = { duration: 0.35, ease: 'easeInOut' }

/** In seconds. The examples fall into the model, and then its answers turn. */
export const FALL_SECONDS = 0.5
export const LAND_TRANSITION: Transition = {
  delay: 0.3,
  duration: 0.3,
  ease: 'easeOut',
}
export const TURN_SECONDS = 0.2

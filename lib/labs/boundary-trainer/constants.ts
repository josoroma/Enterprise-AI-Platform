import type { Localized } from '@/lib/i18n/types'
import type { Layout } from '@/lib/labs/boundary-trainer/types'
import type { Weights } from '@/lib/labs/learning'

/** A line that gets most examples wrong, so there is something to learn. */
export const START: Weights = [0.3, 0.2, -0.9]

export const RATE = 0.6

export const MAX_STEPS = 30

/** How many labels the challenge asks to change. */
export const LABELS_TO_CHANGE = 3

/** How many earlier lines stay on the drawing. */
export const TRAIL_STEPS = 2

/** How long the line takes to turn one step, and more for each step it skips. */
export const SWING = { first: 0.25, next: 0.035 }

export const LAYOUTS: Record<'narrow' | 'wide', Layout> = {
  narrow: {
    width: 310,
    height: 308,
    box: { x: 25, y: 24, width: 277, height: 244 },
    radius: 6.5,
    reach: 27,
    tickOffset: 16,
    nameOffset: 35,
    labelInset: 6,
  },
  wide: {
    width: 440,
    height: 376,
    box: { x: 28, y: 26, width: 404, height: 308 },
    radius: 7.5,
    reach: 24,
    tickOffset: 18,
    nameOffset: 37,
    labelInset: 9,
  },
}

/** About how wide a letter of a name is, in viewBox units, at the largest. */
export const LETTER_WIDTH = 7.4

/**
 * CSS picks one, so the static page is right before any script runs. The phone's
 * drawing is enlarged on a tablet, and its letters shrink so they do not grow.
 */
export const SHOWN_LAYOUTS = [
  {
    size: 'narrow',
    shown: '@2xl/lab:hidden',
    letters:
      'text-[14.75px] @min-[18.5rem]:text-[12.5px] @min-[25rem]:text-[10.5px]',
  },
  {
    size: 'wide',
    shown: 'hidden @2xl/lab:block',
    letters: 'text-[12.5px]',
  },
] as const

/** The bars of "Right at each step", in viewBox units. */
export const HISTORY = {
  height: 72,
  pitch: 9,
  bar: 6,
  /** A step with nothing right, or still to come, leaves a mark this high. */
  minBar: 1.5,
}

export const BOUNDARY_TRAINER_TEXT = {
  title: { es: 'Una línea que aprende', en: 'A line that learns' },
  task: {
    es: 'Entrene el modelo paso a paso y mire cómo se mueve la línea.',
    en: 'Train the model step by step and watch the line move.',
  },
  taskMissing: {
    es: 'Mire qué hace el modelo con los ejemplos que nunca vio y después decida con qué entrenarlo.',
    en: 'See what the model does with the examples it never saw, then decide what to train it with.',
  },
  step: { es: 'Paso', en: 'Step' },
  stepOf: { es: '{step} de {steps}', en: '{step} of {steps}' },
  test: { es: 'Probar con casos nuevos', en: 'Try it on new cases' },
  putBack: { es: 'Restaurar las etiquetas', en: 'Put the labels back' },
  trainWith: { es: 'Entrenar con', en: 'Train with' },
  /** For a lesson that does not name the two together. */
  bothGroups: { es: 'Los dos grupos', en: 'Both groups' },
  examples: { es: 'Ejemplos', en: 'Examples' },
  fresh: { es: 'Casos nuevos', en: 'New cases' },
  count: { es: '{right} de {total}', en: '{right} of {total}' },
  right: { es: 'aciertos', en: 'right' },
  untried: { es: 'Sin probar', en: 'Not tried' },
  wrongSide: { es: 'Lado equivocado', en: 'Wrong side' },
  mover: { es: 'Mueve más la línea', en: 'Moves the line most' },
  trail: { es: 'Líneas de antes', en: 'Earlier lines' },
  relabeled: { es: 'Etiqueta cambiada', en: 'Changed label' },
  history: { es: 'Aciertos en cada paso', en: 'Right at each step' },
  historyNow: {
    es: 'Aciertos en cada paso, del 0 al {step}: {counts}.',
    en: 'Right at each step, from 0 to {step}: {counts}.',
  },
  tapHint: {
    es: 'Toque un ejemplo para cambiar su etiqueta.',
    en: 'Tap an example to change its label.',
  },
  keyHint: {
    es: 'Con el teclado, use las flechas y Enter.',
    en: 'On a keyboard, use the arrow keys and Enter.',
  },
  targets: {
    es: 'Ejemplos, de izquierda a derecha',
    en: 'Examples, from left to right',
  },
  measures: {
    es: '{x}: {across}. {y}: {up}.',
    en: '{x}: {across}. {y}: {up}.',
  },
  label: { es: 'Etiqueta: {label}.', en: 'Label: {label}.' },
  labelChanged: {
    es: 'Etiqueta cambiada: {label}.',
    en: 'Changed label: {label}.',
  },
  onWrongSide: { es: 'Del lado equivocado.', en: 'On the wrong side.' },
  changeLabel: { es: 'Cambiar etiqueta.', en: 'Change label.' },
  simulated: {
    es: 'Los datos son inventados y cada caso tiene dos medidas. Un modelo real puede usar cientos o miles de medidas, y a menudo una línea recta no alcanza. Aquí la línea siempre empieza en el mismo lugar, elegido para que falle.',
    en: 'The data is invented, and each case has two measurements. A real model can use hundreds or thousands of them, and a straight line is often not enough. Here the line always starts in the same place, chosen so that it fails.',
  },
} satisfies Record<string, Localized>

/** What the reader is seeing. The first that applies is shown. */
export const READINGS = {
  start: {
    es: 'La línea empieza mal puesta y acierta {right} de {total} {things}.',
    en: 'The line starts in a bad position and gets {right} of {total} {things} right.',
  },
  training: {
    es: 'En el paso {step}, la línea acierta {right} de {total}. Los que están del lado equivocado son los que más mueven la línea.',
    en: 'At step {step}, the line gets {right} of {total} right. The ones on the wrong side move the line the most.',
  },
  learned: {
    es: 'La línea acierta los {total} ejemplos que vio. Falta saber qué hace con los que no vio.',
    en: 'The line gets all {total} examples right. You still don’t know how it does on ones it has never seen.',
  },
  tested: {
    es: 'La línea acierta los {total} ejemplos que vio y {fresh} de {all} casos nuevos. Con los nuevos nunca entrenó.',
    en: 'The line gets all {total} examples right and {fresh} of {all} new cases. It never trained on the new ones.',
  },
  testing: {
    es: 'De {all} casos nuevos acierta {fresh}.',
    en: 'Of {all} new cases, it gets {fresh} right.',
  },
  changed: {
    es: 'Etiquetas cambiadas: {n}. Con otras etiquetas, la línea empieza otra vez desde el paso 0.',
    en: 'Labels changed: {n}. With different labels, the line starts over from step 0.',
  },
  changedTraining: {
    es: 'Etiquetas cambiadas: {n}. En el paso {step}, la línea acierta {right} de {total} según las etiquetas originales.',
    en: 'Labels changed: {n}. At step {step}, the line gets {right} of {total} right by the original labels.',
  },
  mislearned: {
    es: 'Etiquetas cambiadas: {n}. La línea aprendió lo que usted le enseñó: acierta {right} de {total} según las etiquetas originales.',
    en: 'Labels changed: {n}. The line learned what you taught it: {right} of {total} right by the original labels.',
  },
  partly: {
    es: 'Etiquetas cambiadas: {n}. La línea aprendió una parte del cambio: acierta {right} de {total} según las etiquetas originales.',
    en: 'Labels changed: {n}. The line learned part of the change: {right} of {total} right by the original labels.',
  },
  bent: {
    es: 'Etiquetas cambiadas: {n}. La línea no aprendió el cambio, pero se desvió: acierta {right} de {total} según las etiquetas originales.',
    en: 'Labels changed: {n}. The line did not learn the change, but it was pulled off course: {right} of {total} right by the original labels.',
  },
  resisted: {
    es: 'Etiquetas cambiadas: {n}. Los demás ejemplos pesaron más que el cambio, y la línea no lo aprendió: acierta {right} de {total} según las etiquetas originales.',
    en: 'Labels changed: {n}. The other examples outweighed the change, and the line did not learn it: {right} of {total} right by the original labels.',
  },
  tryTogether: {
    es: 'Restaure las etiquetas y pruebe con tres ejemplos que estén juntos y tengan la misma etiqueta.',
    en: 'Put the labels back and try three examples that are close together and have the same label.',
  },
  firstOnly: {
    es: '{first}: en el paso {step} acierta {right} de {total}. Solo sus ejemplos mueven la línea.',
    en: '{first}: {right} of {total} right at step {step}. Only its examples move the line.',
  },
  unseen: {
    es: '{label}: acierta {right} de {total}. Nadie le mostró al modelo esos ejemplos, así que no mueven la línea. Si suma {both}, el resultado parece mejor: {sum} de {all}.',
    en: '{label}: {right} of {total} right. Nobody showed the model those examples, so they don’t move the line. Add up {both} and the result looks better: {sum} of {all}.',
  },
  bothStart: {
    es: 'Ahora el modelo entrena con los {all} ejemplos, a partir de la línea que ya aprendió. Todavía acierta {sum}.',
    en: 'Now the model trains with all {all} examples, starting from the line it already learned. It still gets {sum} right.',
  },
  bothWorse: {
    es: 'En el paso {step}, el modelo acierta {sum} de {all}, menos que al empezar. Mientras gira hacia los ejemplos que faltaban, la línea pierde alguno que ya acertaba.',
    en: 'At step {step}, the model gets {sum} of {all} right, fewer than at the start. As it turns toward the examples that were missing, the line loses some it had right.',
  },
  bothTraining: {
    es: 'En el paso {step}, el modelo acierta {sum} de {all}. Los ejemplos que faltaban ya están en el entrenamiento, y la línea gira hacia ellos.',
    en: 'At step {step}, the model gets {sum} of {all} right. The examples that were missing are now in the training, and the line turns toward them.',
  },
  bothLearned: {
    es: 'Ahora el modelo acierta en {both}. La línea se movió porque cambiaron los ejemplos.',
    en: 'Now the model gets {both} right. The line moved because the examples changed.',
  },
} satisfies Record<string, Localized>

export const GOALS = {
  start: {
    es: 'Entrene la línea hasta que acierte los {n} ejemplos y los casos nuevos. Después cambie tres etiquetas y entrénela otra vez, hasta que aprenda el error.',
    en: 'Train the line until it gets the {n} examples and the new cases right. Then change three labels and train it again, until it learns the mistake.',
  },
  learned: {
    es: 'La línea ya acertó los {n} ejemplos y los casos nuevos. Ahora cambie tres etiquetas y entrénela otra vez, hasta que aprenda el error.',
    en: 'The line has already gotten the {n} examples and the new cases right. Now change three labels and train it again, until it learns the mistake.',
  },
  mislearned: {
    es: 'La línea ya aprendió etiquetas equivocadas. Ahora restaure las originales y entrénela hasta que acierte los {n} ejemplos y los casos nuevos.',
    en: 'The line has already learned wrong labels. Now put the original ones back and train it until it gets the {n} examples and the new cases right.',
  },
  done: {
    es: 'La línea aprendió de todo lo que le enseñaron, también de las etiquetas equivocadas.',
    en: 'The line learned from everything it was taught, wrong labels included.',
  },
  missing: {
    es: 'Logre que el modelo acierte en {both}.',
    en: 'Train the model until it gets {both} right.',
  },
  missingDone: {
    es: 'El entrenamiento fue el mismo. Al modelo le faltaban los ejemplos que usted agregó.',
    en: 'The training was the same. What the model lacked was the examples you added.',
  },
} satisfies Record<string, Localized>

/** The drawing in words. */
export const PICTURE = {
  plot: {
    es: 'Gráfico de {things}. En horizontal, {x}; en vertical, {y}.',
    en: 'Plot of {things}. Across, {x}; up, {y}.',
  },
  side: { es: '«{label}» queda {place}.', en: '“{label}” is {place}.' },
  'top-left': { es: 'arriba a la izquierda', en: 'at the top left' },
  'top-right': { es: 'arriba a la derecha', en: 'at the top right' },
  'bottom-left': { es: 'abajo a la izquierda', en: 'at the bottom left' },
  'bottom-right': { es: 'abajo a la derecha', en: 'at the bottom right' },
  right: {
    es: '{name}: {right} de {total} del lado correcto.',
    en: '{name}: {right} of {total} on the correct side.',
  },
} satisfies Record<string, Localized>

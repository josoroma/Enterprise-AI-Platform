import type { Localized } from '@/lib/i18n/types'
import type {
  DiffusionState,
  Noise,
  PictureId,
} from '@/lib/labs/diffusion-steps/types'

/** Cells on each side. Tones go from 0, the paper, to 1, the darkest ink. */
export const SIDE = 24

/** Shades of ink. With fewer, rounding hides noise that is still there. */
export const SHADES = 8

export const MAX_STEPS = 30

/** Each step removes this share of the noise that is left. */
export const REMOVED = 0.15

/** A picture counts as finished with this much noise left, or less. */
export const FINISHED = 0.1

/** The steps where the prompt starts to show, and the picture is clear. */
export const SHOWS_AT = 4
export const CLEAR_AT = 8

export const NOISES = ['a', 'b', 'c'] as const

export const PICTURES = ['bridge', 'station'] as const

/** The steps the strip under the picture keeps in sight. */
export const MOMENTS = [0, 5, 10, 15, 30]

/** "Remove noise" goes from the first step to the last in three seconds. */
export const STEP_MS = 100

export const START: DiffusionState = {
  picture: 'bridge',
  noise: 'a',
  steps: 0,
  isPlaying: false,
  kept: [],
}

/** What each finished picture shows, for whoever cannot see it. */
export const SCENES: Record<PictureId, Record<Noise, Localized>> = {
  bridge: {
    a: {
      es: 'un tren de vapor con vagones que va hacia la derecha por un puente de arcos',
      en: 'a steam train with coaches heading right over a bridge with arches',
    },
    b: {
      es: 'un tren de vapor con un vagón que va hacia la izquierda por un puente alto de arcos',
      en: 'a steam train with one coach heading left over a tall bridge with arches',
    },
    c: {
      es: 'un tren de vapor con un vagón que va hacia la derecha por un puente bajo, delante de una loma',
      en: 'a steam train with one coach heading right over a low bridge, in front of a hill',
    },
  },
  station: {
    a: {
      es: 'una estación con un reloj, a la izquierda, y la luna, a la derecha, sobre las vías',
      en: 'a station with a clock, on the left, and the moon, on the right, above the rails',
    },
    b: {
      es: 'una estación con un reloj, a la derecha, y la luna, a la izquierda, sobre las vías',
      en: 'a station with a clock, on the right, and the moon, on the left, above the rails',
    },
    c: {
      es: 'una estación ancha con un reloj y cuatro ventanas, y la luna, a la izquierda, sobre las vías',
      en: 'a wide station with a clock and four windows, and the moon, on the left, above the rails',
    },
  },
}

export const DIFFUSION_STEPS_TEXT = {
  title: { es: 'Del ruido a la imagen', en: 'From noise to picture' },
  task: {
    es: 'Avance paso a paso y después cambie el ruido inicial sin tocar el prompt.',
    en: 'Move through the steps, then change the starting noise and leave the prompt alone.',
  },
  prompt: { es: 'Prompt', en: 'Prompt' },
  noise: { es: 'Ruido inicial', en: 'Starting noise' },
  step: { es: 'Paso', en: 'Step' },
  stepOf: { es: '{step} de {steps}', en: '{step} of {steps}' },
  moment: { es: 'Paso {step}', en: 'Step {step}' },
  remove: { es: 'Quitar ruido', en: 'Remove noise' },
  stop: { es: 'Detener', en: 'Stop' },
  again: { es: 'Volver al ruido', en: 'Back to the noise' },
  left: { es: 'Ruido que queda', en: 'Noise left' },
  finished: { es: 'Imágenes terminadas', en: 'Finished pictures' },
  noiseName: { es: 'Ruido {noise}', en: 'Noise {noise}' },
  readStart: {
    es: 'Esto es ruido puro. El prompt todavía no se nota: el ruido {noise} es el mismo con los dos prompts.',
    en: 'This is pure noise. The prompt does not show yet: noise {noise} is the same for both prompts.',
  },
  readPlaying: {
    es: 'Aquí, cada paso quita el {removed} del ruido que queda.',
    en: 'Here, each step takes away {removed} of the noise that is left.',
  },
  readStep: {
    es: 'Paso {step}: queda el {left} del ruido.',
    en: 'Step {step}: {left} of the noise is left.',
  },
  hintFaint: {
    es: 'El prompt casi no se nota.',
    en: 'The prompt hardly shows.',
  },
  hintShapes: {
    es: 'El prompt empieza a notarse: aparecen formas.',
    en: 'The prompt starts to show: shapes appear.',
  },
  hintClear: {
    es: 'La imagen ya se reconoce, aunque todavía tiene ruido.',
    en: 'You can already recognize the picture, even with noise on it.',
  },
  readFinished: {
    es: 'Esta imagen salió del prompt {prompt} y del ruido {noise}.',
    en: 'This picture came from the prompt {prompt} and noise {noise}.',
  },
  readOtherNoise: {
    es: 'El mismo prompt, palabra por palabra, dio otra imagen, porque esta empezó en otro ruido.',
    en: 'The same prompt, word for word, gave another picture, because this one started from another noise.',
  },
  readOtherPrompt: {
    es: 'Del mismo ruido salió otra imagen, porque esta vez otro prompt guio cada paso.',
    en: 'The same noise gave another picture, because this time another prompt guided every step.',
  },
  goal: {
    es: 'Termine dos imágenes del mismo prompt que salgan distintas.',
    en: 'Finish two pictures of the same prompt that come out different.',
  },
  goalMet: {
    es: 'Compare las dos imágenes de {prompt}: una empezó en el ruido {first} y la otra, en el {second}.',
    en: 'Compare the two pictures of {prompt}: one started from noise {first} and the other from noise {second}.',
  },
  altNoise: {
    es: 'Cuadros grises al azar: el ruido {noise}, sin ninguna forma.',
    en: 'Random gray squares: noise {noise}, with no shape in it.',
  },
  altFaint: {
    es: 'Paso {step} de {steps}: cuadros grises al azar, con manchas que apenas se notan.',
    en: 'Step {step} of {steps}: random gray squares, with patches that hardly show.',
  },
  altShapes: {
    es: 'Paso {step} de {steps}: entre el ruido aparece {scene}.',
    en: 'Step {step} of {steps}: through the noise you can make out {scene}.',
  },
  altFinished: {
    es: 'Paso {step} de {steps}: {scene}.',
    en: 'Step {step} of {steps}: {scene}.',
  },
  altNone: {
    es: 'Imágenes terminadas: ninguna todavía.',
    en: 'Finished pictures: none yet.',
  },
  altKept: {
    es: 'Imágenes terminadas: {count}. {list}.',
    en: 'Finished pictures: {count}. {list}.',
  },
  altPair: {
    es: '{prompt} con el ruido {noise}: {scene}',
    en: '{prompt} with noise {noise}: {scene}',
  },
  simulated: {
    es: 'Las imágenes son dibujos de 24 por 24 cuadros hechos con reglas fijas, y una fórmula quita el ruido. Un modelo real no tiene una imagen escondida debajo: la construye paso a paso, porque aprendió a hacerlo con millones de imágenes.',
    en: 'The pictures are drawings of 24 by 24 squares made by fixed rules, and a formula removes the noise. A real model has no picture hidden underneath: it builds the picture step by step, because it learned how from millions of images.',
  },
} satisfies Record<string, Localized>

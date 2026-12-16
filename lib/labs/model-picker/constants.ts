import type { Localized } from '@/lib/i18n/types'
import type {
  BarFrame,
  JobState,
  Limit,
  Measure,
  Pace,
} from '@/lib/labs/model-picker/types'

export const MAX_QUALITY = 100

/** Nothing asked for and nobody chosen: how every job starts. */
export const UNTOUCHED: JobState = {
  features: [],
  limits: [],
  quality: 0,
  isCached: false,
  choice: null,
  isAnswered: false,
}

/**
 * The bar sits under the name on a phone and beside it from 576px (`@xl`). The
 * text of a row is HTML, so it grows with the reader's browser.
 */
export const BAR_FRAMES = {
  narrow: { width: 264, height: 10, minWidth: 6 },
  wide: { width: 360, height: 13, minWidth: 6 },
} satisfies Record<string, BarFrame>

/** Keeps the stroke of a bar inside its viewBox. */
export const BAR_INSET = 0.75

/** In seconds, as Motion takes it. */
export const FALL_TRANSITION = { duration: 0.25, ease: 'easeOut' } as const

/** What depends on whether the bars are money or energy. */
export const MEASURE_TEXT = {
  cost: {
    heading: {
      month: { es: 'Costo al mes', en: 'Monthly cost' },
      once: { es: 'Costo', en: 'Cost' },
    },
    spread: {
      month: {
        es: 'Cuestan entre {least} y {most} al mes.',
        en: 'They cost between {least} and {most} a month.',
      },
      once: {
        es: 'Cuestan entre {least} y {most}.',
        en: 'They cost between {least} and {most}.',
      },
    },
    breaksForLess: {
      es: 'Eligió {name}. Cuesta menos, pero no sirve para este trabajo: {reason}.',
      en: 'You chose {name}. It is cheaper, but it does not fit this job. Reason: {reason}.',
    },
    higher: {
      es: 'Eligió {name}. Cumple todo, pero hay otro que también cumple y cuesta menos.',
      en: 'You chose {name}. It meets every need, but so does another one that costs less.',
    },
    best: {
      es: 'Cumple todo por el menor costo',
      en: 'Fits the job at the lowest cost',
    },
    beaten: {
      es: 'Otro cumple todo y cuesta menos',
      en: 'Another fits the job for less',
    },
    simulated: {
      es: 'Los modelos, precios, tiempos y puntajes son inventados. Con un modelo real, la calidad la mide usted con sus propios casos.',
      en: 'The models, prices, times and scores are invented. You measure a real model’s quality with your own cases.',
    },
  },
  energy: {
    heading: {
      month: { es: 'Energía al mes', en: 'Monthly energy' },
      once: { es: 'Energía', en: 'Energy' },
    },
    spread: {
      month: {
        es: 'Gastan entre {least} y {most} al mes.',
        en: 'They use between {least} and {most} a month.',
      },
      once: {
        es: 'Gastan entre {least} y {most}.',
        en: 'They use between {least} and {most}.',
      },
    },
    breaksForLess: {
      es: 'Eligió {name}. Gasta menos energía, pero no sirve para este trabajo: {reason}.',
      en: 'You chose {name}. It uses less energy, but it does not fit this job. Reason: {reason}.',
    },
    higher: {
      es: 'Eligió {name}. Cumple todo, pero hay otro que también cumple y gasta menos energía.',
      en: 'You chose {name}. It meets every need, but so does another one that uses less energy.',
    },
    best: {
      es: 'Cumple todo con la menor energía',
      en: 'Fits the job with the least energy',
    },
    beaten: {
      es: 'Otro cumple todo y gasta menos',
      en: 'Another fits the job and uses less',
    },
    simulated: {
      es: 'Los modelos, sus puntajes y las unidades de energía son inventados. La calidad de un modelo real la mide usted con sus propios casos.',
      en: 'The models, their scores and the units of energy are invented. You measure the quality of a real model with your own cases.',
    },
  },
} satisfies Record<Measure, Record<string, Localized | Record<Pace, Localized>>>

/** A limit as a requirement, and as a reason to leave someone out. */
export const LIMIT_TEXT = {
  context: {
    need: { es: 'Cabe todo el texto', en: 'The whole text fits' },
    missing: {
      es: 'Solo le caben {value} tokens',
      en: 'Only {value} tokens fit',
    },
  },
  seconds: {
    need: { es: 'Responde a tiempo', en: 'Answers in time' },
    missing: {
      es: 'Tarda {value} en empezar',
      en: 'Takes {value} to start',
    },
  },
} satisfies Record<Limit, Record<string, Localized>>

export const MODEL_PICKER_TEXT = {
  title: { es: '¿Quién puede con este trabajo?', en: 'Who can do this job?' },
  task: {
    es: 'Active lo que el trabajo necesita. De los modelos que quedan, elija el de la barra más corta.',
    en: 'Turn on what the job needs. Of the models left, choose the one with the shortest bar.',
  },
  jobs: { es: 'El trabajo', en: 'The job' },
  jobText: { es: '{label}. {text}', en: '{label}. {text}' },
  needs: {
    es: '¿Qué necesita este trabajo?',
    en: 'What does this job need?',
  },
  minimum: { es: 'Calidad mínima', en: 'Minimum quality' },
  minimumOf: { es: '{value} de {max}', en: '{value} of {max}' },
  line: { es: 'mínimo', en: 'minimum' },
  candidates: { es: 'Modelos', en: 'Models' },
  quality: { es: 'Calidad', en: 'Quality' },
  /** The line of the drawing has the number, which moves with the slider. */
  belowLine: {
    es: 'No llega a la calidad mínima',
    en: 'Below the minimum quality',
  },
  /** For a minimum of the job that the reader did not ask for. */
  belowMinimum: {
    es: 'No llega a una calidad de {value}',
    en: 'Quality is below {value}',
  },
  units: { es: '{value} unidades', en: '{value} units' },
  oneUnit: { es: '{value} unidad', en: '{value} unit' },
  cache: {
    es: 'Guardar en caché lo repetido',
    en: 'Cache the repeated part',
  },
  cacheHelp: {
    es: 'Cada solicitud lleva {sent} tokens, y {repeated} son siempre los mismos.',
    en: 'Each request sends {sent} tokens, and {repeated} of them are always the same.',
  },
  choose: { es: 'Elegir', en: 'Choose' },
  nextJob: { es: 'Siguiente trabajo', en: 'Next job' },
  right: { es: 'correcto', en: 'right' },
  wrong: { es: 'incorrecto', en: 'wrong' },
  out: { es: 'fuera', en: 'out' },

  start: {
    es: 'Usted todavía no ha pedido nada, así que quedan los {total} modelos.',
    en: 'You have not asked for anything yet, so all {total} models are left.',
  },
  allLeft: {
    es: 'Los {total} modelos cumplen lo que usted ha pedido hasta ahora.',
    en: 'All {total} models meet what you have asked for so far.',
  },
  someLeft: {
    es: 'Quedan {left} de {total}: {names}.',
    en: '{left} of {total} are left: {names}.',
  },
  oneLeft: {
    es: 'Queda 1 de {total}: {names}.',
    en: '1 of {total} is left: {names}.',
  },
  nobodyByQuality: {
    es: 'Ningún modelo cumple todo lo que usted pidió. Revise si la calidad mínima es más alta de lo que el trabajo pide.',
    en: 'No model meets everything you asked for. Check whether the minimum quality is higher than the job asks for.',
  },
  nobody: {
    es: 'Ningún modelo cumple todo lo que usted pidió. Revise si activó algo que el trabajo no pide.',
    en: 'No model meets everything you asked for. Check whether you turned on something the job does not ask for.',
  },
  cached: {
    es: 'Con caché, {name} baja de {before} a {after} al mes.',
    en: 'With the cache, {name} goes from {before} to {after} a month.',
  },
  /** Said of nobody by name, because there can be one or several. */
  uncached: {
    es: 'Si una barra no cambió, ese modelo no admite la caché.',
    en: 'If a bar did not change, that model does not support caching.',
  },
  breaks: {
    es: 'Eligió {name}. No sirve para este trabajo: {reason}.',
    en: 'You chose {name}. It does not fit this job. Reason: {reason}.',
  },
  needIsOff: {
    es: 'Falta activar «{need}».',
    en: 'You have not turned on “{need}” yet.',
  },
  minimumIsLow: {
    es: 'El trabajo pide {needed} y usted tiene el mínimo en {asked}.',
    en: 'The job asks for {needed}, and your minimum is at {asked}.',
  },
  rightButOut: {
    es: 'Acertó. Ese modelo aparecía fuera porque usted pidió más de lo que el trabajo necesita.',
    en: 'You are right. That model was out because you asked for more than the job needs.',
  },
  otherIsOut: {
    es: 'Ese otro aparece fuera porque usted pidió más de lo que el trabajo necesita.',
    en: 'That other one is out because you asked for more than the job needs.',
  },
  /** The drawing has just left out more of them. */
  askedTooLittle: {
    es: 'Le faltó pedir algo que el trabajo necesita. Las filas muestran ahora quién más queda fuera y por qué.',
    en: 'You left out something the job needs. The rows now show who else is out, and why.',
  },

  goal: {
    es: 'Elija el modelo correcto para cada trabajo.',
    en: 'Choose the right model for each job.',
  },
  goalOfOne: {
    es: 'Elija el modelo correcto para este trabajo.',
    en: 'Choose the right model for this job.',
  },
} satisfies Record<string, Localized>

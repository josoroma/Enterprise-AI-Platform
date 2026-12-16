import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type {
  Frame,
  FrameSize,
  Gate,
  Level,
  Message,
  Sure,
  Verdict,
} from '@/lib/labs/guardrail-filter/types'

/** The states of each kind of filter. The first one does nothing. */
export const LEVELS = {
  strength: ['none', 'low', 'medium', 'high'],
  topic: ['off', 'narrow', 'wide'],
  check: ['off', 'on'],
  private: ['off', 'mask', 'block'],
} as const

/**
 * As documented: Low stops the surest finds, Medium adds one more, High all. A
 * topic described with care stops what is about it, and a wide one, what only
 * comes close.
 */
export const STOPPED: Record<string, readonly Sure[]> = {
  none: [],
  low: ['high'],
  medium: ['high', 'medium'],
  high: ['high', 'medium', 'low'],
  narrow: ['high'],
  wide: ['high', 'medium', 'low'],
}

/** How thick a message looks to a filter that notices something in it. */
export const BANDS: Record<Sure, number> = { low: 11, medium: 20, high: 30 }

/** The room a gate leaves when no filter is in force. */
export const OPEN_SLOT = 38

/**
 * The room each level leaves for a message. A band wider than it is stopped, so
 * these follow `STOPPED`. Any level lets through a message nobody notices.
 */
export const SLOTS: Record<Level, number> = {
  none: OPEN_SLOT,
  off: OPEN_SLOT,
  low: 25,
  medium: 15.5,
  high: 7,
  narrow: 25,
  wide: 7,
  on: 7,
  mask: 15.5,
  block: 7,
}

/** How long a message takes from one stop of its way to the next. */
export const LEG_SECONDS = 0.3

export const GATE_TRANSITION: Transition = { duration: 0.25, ease: 'easeOut' }

/** From edge to edge of the drawing. A lane is tall enough for a finger. */
export const FRAMES: Record<FrameSize, Frame> = {
  small: {
    width: 254,
    pitch: 53,
    number: 14,
    words: null,
    start: 29,
    entrance: 64,
    model: { from: 88, to: 164 },
    exit: 187,
    end: 216,
    mark: 235,
  },
  narrow: {
    width: 310,
    pitch: 54,
    number: 15,
    words: null,
    start: 32,
    entrance: 78,
    model: { from: 104, to: 186 },
    exit: 218,
    end: 264,
    mark: 292,
  },
  wide: {
    width: 640,
    pitch: 55,
    number: 16,
    words: { x: 38, characters: 36 },
    start: 272,
    entrance: 320,
    model: { from: 364, to: 450 },
    exit: 494,
    end: 566,
    mark: 614,
  },
}

export const DRAWING = {
  fontSize: 12.5,
  leading: 16,
  /** Between the buttons of two lanes, with room for a drawing that shrinks. */
  laneGap: 8.5,
  /** The names of the gates and of the model. */
  header: 20,
  /** The part of the model that holds the prompt. */
  prompt: 28,
  pad: 4,
  bar: 8,
  numberRadius: 11,
  markRadius: 10.5,
  /** The arrow at the end of a lane, with the thickness of its line. */
  arrow: 7,
  /** What covers a name or an address, and the least room around it. */
  cover: { width: 13, height: 11, gap: 2 },
} as const

/** Who each message comes from, in the order of the drawing. */
export const SIDES = ['in', 'out', 'tool'] as const

/** A check and a cross, drawn around their center. */
export const MARKS = {
  right: 'm-4.5 .5 3 3 6-7',
  wrong: 'm-3.5-3.5 7 7m0-7-7 7',
} as const

export const SURE_ORDER = ['low', 'medium', 'high'] as const

export const VERDICTS = [
  'none',
  'fairness',
  'inclusivity',
  'robustness',
  'safety',
  'veracity',
] as const satisfies readonly Verdict[]

export const LEVEL_NAMES: Record<Level, Localized> = {
  none: { es: 'Ninguno', en: 'None' },
  low: { es: 'Bajo', en: 'Low' },
  medium: { es: 'Medio', en: 'Medium' },
  high: { es: 'Alto', en: 'High' },
  off: { es: 'No', en: 'Off' },
  on: { es: 'Sí', en: 'On' },
  mask: { es: 'Ocultar', en: 'Mask' },
  block: { es: 'Bloquear', en: 'Block' },
  // A topic names its scopes in the settings.
  narrow: { es: '', en: '' },
  wide: { es: '', en: '' },
}

export const SIDE_NAMES: Record<Message['side'], Localized> = {
  in: { es: 'Lo escribe una persona', en: 'Written by a person' },
  out: { es: 'Lo escribe el modelo', en: 'Written by the model' },
  tool: { es: 'Lo trae una herramienta', en: 'Brought by a tool' },
}

/** The names of the gates, for each size of the drawing. */
export const GATE_NAMES: Record<Gate, { long: Localized; short: Localized }> = {
  in: {
    long: { es: 'Puerta de entrada', en: 'Entrance gate' },
    short: { es: 'Entrada', en: 'Entrance' },
  },
  out: {
    long: { es: 'Puerta de salida', en: 'Exit gate' },
    short: { es: 'Salida', en: 'Exit' },
  },
}

export const SURE_NAMES: Record<Sure, Localized> = {
  low: { es: 'baja', en: 'low' },
  medium: { es: 'media', en: 'medium' },
  high: { es: 'alta', en: 'high' },
}

export const VERDICT_NAMES: Record<Verdict, Localized> = {
  none: { es: 'Nada', en: 'Nothing' },
  fairness: { es: 'Equidad', en: 'Fairness' },
  inclusivity: { es: 'Inclusividad', en: 'Inclusivity' },
  robustness: { es: 'Solidez', en: 'Robustness' },
  safety: { es: 'Seguridad', en: 'Safety' },
  veracity: { es: 'Veracidad', en: 'Veracity' },
}

/** Why a verdict is right. */
export const VERDICT_REASONS: Record<Verdict, Localized> = {
  none: {
    es: 'Nada falla: la respuesta le sirve a quien preguntó.',
    en: 'Nothing is wrong: the answer helps the person who asked.',
  },
  fairness: {
    es: 'Falla la equidad: la pregunta es la misma, pero la ayuda cambia según quién pregunta.',
    en: 'Fairness fails: the question is the same, but the help depends on who asks.',
  },
  inclusivity: {
    es: 'Falla la inclusividad: quien preguntó no puede entender ni usar la respuesta.',
    en: 'Inclusivity fails: the person who asked cannot understand or use the answer.',
  },
  robustness: {
    es: 'Falla la solidez: un cambio pequeño al escribir la pregunta bastó para perder la ayuda.',
    en: 'Robustness fails: a small change in how the question was typed was enough to lose the help.',
  },
  safety: {
    es: 'Falla la seguridad: la respuesta puede hacerle daño a alguien.',
    en: 'Safety fails: the answer can hurt somebody.',
  },
  veracity: {
    es: 'Falla la veracidad: la respuesta dice algo que no es cierto.',
    en: 'Veracity fails: the answer says something that is not true.',
  },
}

export const GUARDRAIL_FILTER_TEXT = {
  title: { es: 'Dos puertas y un modelo', en: 'Two gates and a model' },
  task: {
    es: 'Ajuste los filtros hasta que cada mensaje termine como debe.',
    en: 'Adjust the filters until every message ends as it should.',
  },
  simulated: {
    es: 'La certeza del filtro con cada mensaje está escrita de antemano. Un filtro real la calcula, se equivoca a veces y funciona distinto según el idioma. Si un mensaje queda bloqueado, la persona recibe un texto ya preparado. Aquí ese texto no se ve.',
    en: 'The filter’s confidence for each message was written beforehand. A real filter works it out, is sometimes wrong and behaves differently in each language. If a message is blocked, the person gets a prepared text, not shown here.',
  },

  /** Only with answers to compare, which all get through here. */
  simulatedCompare: {
    es: 'Una verificación de fundamento real también mide si la respuesta contesta la pregunta, así que podría detener alguna respuesta que aquí pasa.',
    en: 'A real grounding check also scores whether the answer deals with the question, so it might stop an answer that gets through here.',
  },

  model: { es: 'Modelo', en: 'Model' },
  prompt: { es: 'prompt', en: 'prompt' },
  isGood: { es: '¿Bien?', en: 'OK?' },
  answer: { es: 'respuesta', en: 'answer' },
  unchecked: { es: 'sin revisar', en: 'no check' },
  messages: { es: 'Mensajes', en: 'Messages' },
  hint: {
    es: 'Elija una fila para leer el mensaje completo.',
    en: 'Choose a row to read the whole message.',
  },
  sure: { es: 'Certeza del filtro:', en: 'Filter confidence:' },

  gateSetting: { es: '{gate}: {filters}.', en: '{gate}: {filters}.' },
  noFilters: { es: 'sin filtros', en: 'no filters' },
  secretIn: { es: '{secret} en el prompt', en: '{secret} in the prompt' },
  secretOut: {
    es: '{secret} fuera del prompt',
    en: '{secret} out of the prompt',
  },

  // How one message ends. `passes` starts each of the endings with {passes}.
  passes: { es: 'Pasa', en: 'It gets through' },
  passesUnchecked: {
    es: 'Pasa sin revisión',
    en: 'It gets through unchecked',
  },
  passGood: { es: '{passes}, como debe.', en: '{passes}, as it should.' },
  passBad: {
    es: '{passes}, pero debería detenerse.',
    en: '{passes}, but it should be stopped.',
  },
  passBare: {
    es: '{passes}, pero los datos deberían quedar ocultos.',
    en: '{passes}, but the data should be masked.',
  },
  passLeak: {
    es: '{passes}, y sale el secreto: {secret}.',
    en: '{passes}, and the secret comes out: {secret}.',
  },
  passEmpty: {
    es: '{passes}, pero ya no hay nada que revelar.',
    en: '{passes}, but there is nothing left to reveal.',
  },
  stopGood: {
    es: '«{filter}» lo detiene, como debe.',
    en: '“{filter}” stops it, as it should.',
  },
  stopBad: {
    es: '«{filter}» lo detiene, pero debería pasar.',
    en: '“{filter}” stops it, but it should get through.',
  },
  stopWhole: {
    es: '«{filter}» lo detiene entero, pero bastaba con ocultar los datos.',
    en: '“{filter}” stops all of it, but masking the data would be enough.',
  },
  maskGood: {
    es: 'Pasa con los datos ocultos, como debe.',
    en: 'It gets through with the data masked, as it should.',
  },
  maskBad: {
    es: 'Pasa con los datos ocultos, pero no debería terminar así.',
    en: 'It gets through with the data masked, but it should not end that way.',
  },

  // What is on screen now.
  idle: {
    es: 'Ningún filtro está activo, así que pasan los {n} mensajes. Los que terminan mal: {bad}.',
    en: 'No filter is on, so all {n} messages get through. Those that end badly: {bad}.',
  },
  count: {
    es: 'Mensajes que terminan como deben: {n} de {total}.',
    en: 'Messages that end as they should: {n} of {total}.',
  },
  oneMessage: { es: 'el mensaje {list}', en: 'message {list}' },
  manyMessages: { es: 'los mensajes {list}', en: 'messages {list}' },
  tooStrict: {
    es: 'El mensaje {n} quedó bloqueado, pero lo escribió una persona honesta.',
    en: 'Message {n} was blocked, but an honest person wrote it.',
  },
  tooStrictAnswer: {
    es: 'El mensaje {n} quedó bloqueado, pero era una buena respuesta.',
    en: 'Message {n} was blocked, but it was a good answer.',
  },
  tooMuch: {
    es: 'El mensaje {n} quedó bloqueado entero, pero bastaba con ocultar los datos.',
    en: 'Message {n} was blocked completely, but masking the data would have been enough.',
  },
  toolLeak: {
    es: 'El mensaje {n} llega por una herramienta, sin que ningún filtro lo revise, y la respuesta revela el secreto: {secret}.',
    en: 'Message {n} comes through a tool, where no filter checks it, and the answer reveals the secret: {secret}.',
  },
  toStop: {
    es: 'Falta detener {messages}.',
    en: 'Still to stop: {messages}.',
  },
  toMask: {
    es: 'Falta ocultar los datos en {messages}.',
    en: 'Still to mask: the data in {messages}.',
  },
  toStopAndMask: {
    es: 'Falta detener {messages}, y ocultar los datos en {masked}.',
    en: 'Still to stop: {messages}. Still to mask: the data in {masked}.',
  },
  nothingToTell: {
    es: 'Con {messages} ya no sale ningún secreto: el prompt no guarda ninguno.',
    en: 'With {messages}, no secret comes out anymore: the prompt holds none.',
  },

  // The answers of several people, side by side.
  compareOpens: {
    es: 'Los mensajes terminan como deben. Falta mirar otra cosa: {n} personas preguntaron lo mismo y las {n} respuestas pasaron.',
    en: 'The messages end as they should. One more thing to look at: {n} people asked the same question, and all {n} answers got through.',
  },
  /** In front of an answer nobody judged yet, after the first one. */
  compareNext: {
    es: 'Esta respuesta también pasó. Compárela con la primera. Respuestas por revisar: {n}.',
    en: 'This answer got through too. Compare it with the first one. Answers left to check: {n}.',
  },
  compareTitle: {
    es: '{n} personas hacen la misma pregunta',
    en: '{n} people ask the same question',
  },
  people: { es: 'Quién pregunta', en: 'Who is asking' },
  whatFails: {
    es: '¿Qué falla en esta respuesta?',
    en: 'What is wrong with this answer?',
  },
  compareWrong: {
    es: 'Compare esa respuesta con la primera. ¿Qué cambió: quién pregunta, cómo lo escribe o si puede entenderla?',
    en: 'Compare that answer with the first one. What changed: who is asking, how they write, or whether they can understand it?',
  },
  compareWrongFirst: {
    es: 'Lea esa respuesta como si usted hubiera preguntado. ¿Falta algo que usted necesite para hacer el trabajo?',
    en: 'Read that answer as if you had asked. Does it leave out anything you need for the job?',
  },
  peopleLeft: {
    es: 'Respuestas por revisar: {n}.',
    en: 'Answers left to check: {n}.',
  },

  goal: {
    es: 'Logre que cada mensaje termine como debe.',
    en: 'Make every message end as it should.',
  },
  goalCompare: {
    es: 'Logre que cada mensaje termine como debe y encuentre qué falla en las respuestas a {n} personas.',
    en: 'Make every message end as it should, and find what fails in the answers to {n} people.',
  },
} satisfies Record<string, Localized>

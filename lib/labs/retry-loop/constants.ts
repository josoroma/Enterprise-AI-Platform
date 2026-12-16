import type { Localized } from '@/lib/i18n/types'
import type { Choice, Frame } from '@/lib/labs/retry-loop/types'

export const CHOICES = ['same', 'again', 'exact', 'person'] as const

/** How many lines of a paper have room. */
export const ROWS = 3

/** Invented, like everything the papers say. The answers are not counted. */
export const TOKENS = { document: 1800, result: 150, phrase: 10, error: 50 }

export const COSTS: Record<Choice, number> = {
  same: TOKENS.document,
  again: TOKENS.document + TOKENS.result + TOKENS.phrase,
  exact: TOKENS.document + TOKENS.result + TOKENS.error,
  person: 0,
}

/** The bar is this long before it starts to shrink its blocks. */
export const TRACK_TOKENS = 16_000

/** A unit is a pixel on a 375px phone. The wide one starts at 576px. */
export const FRAMES = {
  narrow: {
    width: 310,
    inner: 294,
    wire: 304,
    piece: { y: 21, width: 88, height: 38, isOneLine: false },
    model: { y: 70, width: 58, height: 20 },
    paper: { y: 98, width: 135, head: 25, row: 38, pad: 10 },
    check: { y: 254, height: 46, wrap: 33 },
    track: { y: 326, height: 13 },
    height: 341,
    title: 13,
    label: 12,
    value: 13,
  },
  wide: {
    width: 640,
    inner: 612,
    wire: 629,
    piece: { y: 28, width: 188, height: 36, isOneLine: true },
    model: { y: 82, width: 84, height: 28 },
    paper: { y: 112, width: 254, head: 32, row: 45, pad: 16 },
    check: { y: 300, height: 52, wrap: 70 },
    track: { y: 384, height: 15 },
    height: 401,
    title: 15.5,
    label: 14,
    value: 15.5,
  },
} satisfies Record<string, Frame>

/**
 * A phone narrower than the small drawing shrinks it, so its text grows to stay
 * at 12 pixels or more on screen.
 */
export const SMALL_TEXT = '@max-[19rem]:text-[14.8px]'

/** A check and a cross, drawn around their center. */
export const MARKS = {
  good: 'm-3.4 .3 2.4 2.4 4.4-5',
  bad: 'm-2.7-2.7 5.4 5.4m0-5.4-5.4 5.4',
} as const

export const PERSON =
  'M0-5.8a2.8 2.8 0 1 1 0 5.6a2.8 2.8 0 1 1 0-5.6M-5.5 6a5.5 4 0 0 1 11 0'

/** The field that says the document contradicts itself. */
export const CONFLICT_FIELD = 'conflict_detected: true'

export const CHOICE_TEXT: Record<Choice, Localized> = {
  same: { es: 'La misma solicitud', en: 'The same request' },
  again: { es: '«Inténtelo de nuevo»', en: '“Try again”' },
  exact: {
    es: 'Documento, resultado y error exacto',
    en: 'Document, result and exact error',
  },
  person: {
    es: 'Parar y pasarla a una persona',
    en: 'Stop and give it to a person',
  },
}

export const RETRY_LOOP_TEXT = {
  title: { es: '¿Reintentar o parar?', en: 'Retry or stop?' },
  task: {
    es: 'Una extracción falló. Compare el documento con los campos y elija qué hacer.',
    en: 'An extraction failed. Compare the document with the fields and choose what to do.',
  },
  cases: { es: 'Extracciones que fallaron', en: 'Extractions that failed' },
  question: { es: '¿Qué envía de vuelta?', en: 'What do you send back?' },
  another: { es: 'Resolver otro caso', en: 'Solve another case' },
  worked: { es: 'sirvió', en: 'it worked' },
  failed: { es: 'no sirvió', en: 'it did not work' },

  // In the drawing. A line break is where a phone splits it.
  request: { es: 'Solicitud {n}', en: 'Request {n}' },
  noRequest: { es: 'Sin otra solicitud', en: 'No other request' },
  tokens: { es: '{n} tokens', en: '{n} tokens' },
  document: { es: 'Documento', en: 'Document' },
  result: { es: 'Resultado\nfallido', en: 'Failed\nresult' },
  error: { es: 'Error\nexacto', en: 'Exact\nerror' },
  phrase: { es: '«Inténtelo\nde nuevo»', en: '“Try\nagain”' },
  attempt: { es: 'Intento {n}', en: 'Attempt {n}' },
  notSent: { es: 'nunca llegó', en: 'never arrived' },
  passes: { es: 'Pasa el control', en: 'It passes the check' },
  retries: { es: 'Reintentos en total: {n}', en: 'Retries so far: {n}' },

  drawing: {
    es: '{request}. Lleva: {pieces}. {document}: {lines}. {attempt}: {fields}. {check}. {retries}, {total}.',
    en: '{request}. It has: {pieces}. {document}: {lines}. {attempt}: {fields}. {check}. {retries}, {total}.',
  },
  nothing: { es: 'nada', en: 'nothing' },
  wrong: { es: '{field} (mal)', en: '{field} (wrong)' },
  fixed: { es: '{field} (bien)', en: '{field} (right)' },

  // How it went, over the reason the settings give.
  good: { es: 'Arreglado.', en: 'Fixed.' },
  stopped: { es: 'Hizo bien en parar.', en: 'You were right to stop.' },
  bad: { es: 'No sirvió.', en: 'That did not help.' },
  false: {
    es: 'Pasa el control y es falso.',
    en: 'It passes the check, and it is false.',
  },
  needless: { es: 'No hacía falta una persona.', en: 'No person was needed.' },
  start: { es: 'El control la rechazó.', en: 'The check rejected it.' },
  look: {
    es: 'Busque en el documento el dato que falla.',
    en: 'Look in the document for the data that fails.',
  },

  ask: {
    es: 'Hágase dos preguntas: ¿la respuesta está en el documento? ¿Lo que envío dice qué falló?',
    en: 'Ask yourself two things: is the answer in the document? Does what I send say what went wrong?',
  },

  goal: {
    es: 'Resuelva las {cases} extracciones con los reintentos justos. Resueltas: {done}.',
    en: 'Solve all {cases} extractions with no wasted retries. Solved: {done}.',
  },
  exactly: {
    es: 'Usó {n} reintentos, los justos.',
    en: 'You used {n} retries, and wasted none.',
  },
  tooMany: {
    es: 'Usó {n} reintentos. Bastaban {least}.',
    en: 'You used {n} retries. {least} were enough.',
  },

  simulated: {
    es: 'Los documentos, los intentos y los tokens están inventados, y cada final está escrito de antemano. Con un modelo real, la misma solicitud a veces acierta por suerte y un buen reintento puede volver a fallar. Por eso se fija un máximo de intentos.',
    en: 'The documents, the attempts and the tokens are invented, and every ending is written beforehand. With a real model, the same request sometimes works by luck and a good retry can fail again. That is why you set a maximum number of attempts.',
  },
} satisfies Record<string, Localized>

/** What the two questions answer, for each cause and each choice. */
export const READINGS: Record<
  'slip' | 'absent' | 'conflict',
  Record<Choice, Localized>
> = {
  slip: {
    same: {
      es: 'La respuesta está en el documento, pero la solicitud no dice qué falló.',
      en: 'The answer is in the document, but the request does not say what went wrong.',
    },
    again: {
      es: 'La respuesta está en el documento, pero «inténtelo de nuevo» no dice qué falló.',
      en: 'The answer is in the document, but “try again” does not say what went wrong.',
    },
    exact: {
      es: 'La respuesta está en el documento y la solicitud dice qué falló. Con las dos cosas, reintentar sirve.',
      en: 'The answer is in the document, and the request says what went wrong. With both, a retry helps.',
    },
    person: {
      es: 'La respuesta está en el documento. Pruebe antes un reintento que diga qué falló.',
      en: 'The answer is in the document. First try a retry that says what went wrong.',
    },
  },
  absent: {
    same: {
      es: 'La respuesta no está en el documento enviado. Repetir la solicitud no la trae.',
      en: 'The answer is not in the document you sent. Repeating the request does not bring it.',
    },
    again: {
      es: 'La respuesta no está en el documento enviado. Insistir no la trae.',
      en: 'The answer is not in the document you sent. Insisting does not bring it.',
    },
    exact: {
      es: 'La solicitud dice qué falló, pero la respuesta no está en el documento. Ningún reintento la encuentra.',
      en: 'The request says what went wrong, but the answer is not in the document. No retry can find it.',
    },
    person: {
      es: 'La respuesta no está en el documento. Una persona puede conseguirla; otro intento, no.',
      en: 'The answer is not in the document. A person can get it, and another attempt cannot.',
    },
  },
  conflict: {
    same: {
      es: 'El documento dice dos cosas que no cuadran. Leerlo otra vez no dice cuál vale.',
      en: 'The document says two things that do not match. Reading it again does not say which is right.',
    },
    again: {
      es: 'El documento dice dos cosas que no cuadran. Insistir no dice cuál vale.',
      en: 'The document says two things that do not match. Insisting does not say which is right.',
    },
    exact: {
      es: 'La solicitud dice qué falló, pero la falla está en el documento. Ningún reintento sabe qué dato vale.',
      en: 'The request says what went wrong, but the fault is in the document. No retry knows which one is right.',
    },
    person: {
      es: 'El documento se contradice. Los dos datos se guardan, marcados, y una persona decide.',
      en: 'The document contradicts itself. Both values are kept and marked, and a person decides.',
    },
  },
}

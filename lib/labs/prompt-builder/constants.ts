import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type { Frame, Mark, Thread } from '@/lib/labs/prompt-builder/types'

/** The window, drawn for a phone and for a wide lab. One bar is one window. */
export const FRAMES = {
  narrow: {
    width: 310,
    labelHeight: 22,
    barHeight: 38,
    outHeight: 20,
    gap: 4,
    fontSize: 15,
    hasNames: false,
  },
  wide: {
    width: 640,
    labelHeight: 20,
    barHeight: 46,
    outHeight: 20,
    gap: 4,
    fontSize: 12,
    hasNames: true,
  },
} satisfies Record<string, Frame>

/** What does not fit takes this many rows at most. The scale shrinks before. */
export const MAX_OUT_ROWS = 3

/** The narrowest block that holds its letter. */
export const LETTER_WIDTH = 11

/**
 * Where threads turn on a phone, to the left of the ports. The last lane passes
 * beside the marks of other lines without touching them.
 */
export const LANES = { first: 0, step: 4, count: 3, radius: 8 }

/** The letter of a piece, by whether it goes along. */
export const PORT_LOOKS = {
  request: 'border-foreground bg-foreground text-background',
  on: 'border-signal bg-signal text-background',
  off: 'border-dashed border-foreground/60 bg-card text-foreground',
}

/** Each kind of line has a drawing of its own, besides its color. */
export const MARK_LOOKS: Record<Mark, { icon: string; className: string }> = {
  given: {
    icon: 'm6 12.5 4 4L18 8',
    className: 'border-signal bg-signal text-background',
  },
  invented: {
    icon: 'm4 14.5 4-5 4 5 4-5 4 5',
    className: 'border-destructive bg-card text-destructive',
  },
  copied: {
    icon: 'M10 10h8.5v8.5H10zM14 6H5.5v8.5',
    className: 'border-destructive bg-card text-destructive',
  },
  gap: {
    icon: 'M6.5 12h.01M12 12h.01M17.5 12h.01',
    className: 'border-dashed border-foreground/70 bg-card text-foreground',
  },
  plain: {
    icon: 'M7 12h10',
    className: 'border-foreground/50 bg-card text-foreground/70',
  },
}

/**
 * A thread looks like the mark where it ends. To an invented line goes a blue
 * one, for the part of it that is true.
 */
export const THREAD_LOOKS: Record<Thread['mark'], string> = {
  given: 'stroke-signal stroke-2',
  copied: 'stroke-destructive stroke-5',
  gap: 'stroke-foreground/70 stroke-2 [stroke-dasharray:1_5] [stroke-linecap:round]',
}

export const MOVE_TRANSITION: Transition = { duration: 0.3, ease: 'easeOut' }

/** A line that changed lights up and goes back, slowly enough to be seen. */
export const GLOW_TRANSITION: Transition = { duration: 1.4, ease: 'easeOut' }

export const PROMPT_BUILDER_TEXT = {
  title: {
    es: 'Lo que va en la solicitud',
    en: 'What goes in the request',
  },
  task: {
    es: 'Agregue o quite partes y mire qué líneas de la respuesta cambian.',
    en: 'Add or remove parts and see which lines of the answer change.',
  },
  taskWindow: {
    es: 'Elija qué entra en la ventana para que la respuesta sea segura.',
    en: 'Choose what goes in the window so that the answer is safe.',
  },

  request: { es: 'La solicitud', en: 'The request' },
  withTokens: { es: '{piece} ({tokens})', en: '{piece} ({tokens})' },
  version: { es: '{piece}: versión', en: '{piece}: version' },
  read: { es: 'Leer', en: 'Read' },
  readPiece: { es: 'Leer: {piece}', en: 'Read: {piece}' },
  close: { es: 'Cerrar', en: 'Close' },

  window: {
    es: 'Ventana de {tokens}',
    en: 'Window of {tokens}',
  },
  forRequest: { es: 'Solicitud: {n}', en: 'Request: {n}' },
  forAnswer: { es: 'Respuesta: {n}', en: 'Answer: {n}' },
  over: { es: 'Sobran {n}', en: '{n} too many' },
  free: { es: 'Libres: {n}', en: 'Free: {n}' },
  picture: {
    es: 'Ventana de contexto de {window} tokens, con {answer} reservados para la respuesta. Quedan {room} para la solicitud, que tiene {used}: {parts}. {status}.',
    en: 'Context window of {window} tokens, with {answer} kept for the answer. That leaves {room} for the request, which has {used}: {parts}. {status}.',
  },

  answer: { es: 'La respuesta', en: 'The answer' },
  askAgain: { es: 'Pedir otra vez', en: 'Ask again' },
  noAnswer: {
    es: 'Todavía no hay respuesta. Sobran {tokens}.',
    en: 'No answer yet. There are {tokens} too many.',
  },
  line: { es: 'Línea {n}', en: 'Line {n}' },
  given: { es: 'Viene de {parts}', en: 'From {parts}' },
  copied: { es: 'Copiada de {parts}', en: 'Copied from {parts}' },
  invented: { es: 'Inventada', en: 'Made up' },
  inventedWith: {
    es: 'Inventada, con datos de {parts}',
    en: 'Made up, with facts from {parts}',
  },
  gap: { es: 'Dice qué falta ({parts})', en: 'Says what’s missing ({parts})' },
  plain: { es: 'Sin datos', en: 'No facts' },
  changed: { es: 'cambió', en: 'changed' },
  new: { es: 'nueva', en: 'new' },
  gone: { es: 'ya no está', en: 'gone' },

  needs: {
    es: 'Requisitos cumplidos: {n} de {total}',
    en: 'Requirements met: {n} of {total}',
  },
  needMet: { es: 'cumplido', en: 'met' },
  needOpen: { es: 'pendiente', en: 'not met' },
  wordsNow: { es: 'ahora:\u00a0{n}', en: 'now:\u00a0{n}' },

  goal: {
    es: 'Consiga una respuesta que cumpla los {n} requisitos.',
    en: 'Get an answer that meets the {n} requirements.',
  },
  goalWindow: {
    es: 'Haga que la solicitud quepa en la ventana y consiga una respuesta que cumpla los {n} requisitos.',
    en: 'Make the request fit in the window and get an answer that meets the {n} requirements.',
  },
  leanest: {
    es: 'Su solicitud usó {tokens}. Con menos no se cumplen los {n} requisitos.',
    en: 'Your request used {tokens}. With fewer, it cannot meet all {n} requirements.',
  },
  leaner: {
    es: 'Su solicitud usó {tokens}. Se puede lograr con menos.',
    en: 'Your request used {tokens}. It can be done with fewer.',
  },

  alone: {
    es: 'El modelo recibió solo la parte A.',
    en: 'The model received only part A.',
  },
  tooLong: {
    es: 'A la solicitud le sobran {tokens}. Quite una parte o elija una versión más corta.',
    en: 'The request is {tokens} too long. Take out a part or choose a shorter version.',
  },
  fits: {
    es: 'La solicitud ya cabe. Tokens libres:\u00a0{n}.',
    en: 'The request fits now. Free tokens:\u00a0{n}.',
  },
  withPiece: {
    es: 'Con «{piece}», {change}.',
    en: 'With “{piece}”, {change}.',
  },
  withVersion: {
    es: 'Con «{version}» en «{piece}», {change}.',
    en: 'With “{version}” in “{piece}”, {change}.',
  },
  withoutPiece: {
    es: 'Sin «{piece}», {change}.',
    en: 'Without “{piece}”, {change}.',
  },
  same: { es: 'la respuesta quedó igual', en: 'the answer stayed the same' },
  restSame: {
    es: '{change}; lo demás quedó igual',
    en: '{change}; the rest stayed the same',
  },
  and: { es: ', y ', en: ', and ' },
  changedOne: {
    es: 'cambió la línea\u00a0{lines}',
    en: 'line\u00a0{lines} changed',
  },
  changedMany: {
    es: 'cambiaron las líneas {lines}',
    en: 'lines {lines} changed',
  },
  addedOne: {
    es: 'apareció la línea\u00a0{lines}',
    en: 'line\u00a0{lines} appeared',
  },
  addedMany: {
    es: 'aparecieron las líneas {lines}',
    en: 'lines {lines} appeared',
  },
  removedOne: {
    es: 'desapareció la línea\u00a0{lines}',
    en: 'line\u00a0{lines} went away',
  },
  removedMany: {
    es: 'desaparecieron las líneas {lines}',
    en: 'lines {lines} went away',
  },
  askedChanged: {
    es: 'Con la misma solicitud, la línea\u00a0{n} ahora dice: «{text}» También es inventada.',
    en: 'With the same request, line\u00a0{n} now says: “{text}” It is made up too.',
  },
  askedSame: {
    es: 'Al pedir otra vez, la respuesta dice lo mismo.',
    en: 'You asked again, and the answer says the same.',
  },
  countInvented: {
    es: 'Líneas inventadas:\u00a0{n}. Nada en el tono lo delata.',
    en: 'Made-up lines:\u00a0{n}. Nothing in the tone gives it away.',
  },
  countCopied: {
    es: 'Líneas copiadas:\u00a0{n}. Los datos son de otro caso.',
    en: 'Copied lines:\u00a0{n}. The facts are from another case.',
  },
  honest: {
    es: 'Ninguna línea es inventada. Donde falta un dato, la respuesta lo dice.',
    en: 'No line is made up. Where a fact is missing, the answer says so.',
  },
  clean: { es: 'Ninguna línea es inventada.', en: 'No line is made up.' },

  simulated: {
    es: 'Las respuestas están escritas de antemano para cada combinación, y los tokens son números redondos. En el laboratorio, pedir otra vez cambia solo lo inventado. Un modelo real puede cambiar cualquier línea o inventar lo mismo cada vez, y no marca lo que inventa.',
    en: 'The answers were written beforehand for each combination, and the tokens are round numbers. In the lab, asking again changes only what is made up. A real model can change any line or make up the same thing every time, and it does not mark what it makes up.',
  },
  simulatedWindow: {
    es: 'Aquí, una solicitud que no cabe no se envía. Un servicio real puede devolver un error o descartar el texto más antiguo.',
    en: 'Here, a request that does not fit is not sent. A real service can return an error or drop the oldest text.',
  },
} satisfies Record<string, Localized>

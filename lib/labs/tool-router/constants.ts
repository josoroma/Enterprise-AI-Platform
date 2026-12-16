import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type { Fate, Frame } from '@/lib/labs/tool-router/types'

/** The state of a switch the reader has turned on. */
export const ON = 'on'

/** Where a message goes when Claude answers it with text alone. */
export const NO_TOOL = 'no-tool'

export const CABLE_TRANSITION = {
  duration: 0.65,
  ease: [0.3, 0, 0.2, 1],
} satisfies Transition

/** One cable after another, so the eye can follow each one. */
export const CABLE_DELAY = 0.05

/**
 * A unit is a pixel where each drawing takes over: a 320px phone, a 375px one
 * and a lab with room for long lines.
 */
export const FRAMES = {
  small: {
    width: 250,
    fontSize: 12,
    text: { x: 3, width: 80, letters: 14, size: 12, line: 13.5 },
    row: 47,
    disc: { x: 94, radius: 9.5 },
    hook: 119,
    tool: { x: 135, width: 115, pad: 5, size: 12 },
    rule: { letters: 40, codeLetters: 32 },
  },
  narrow: {
    width: 310,
    fontSize: 12,
    text: { x: 6, width: 98, letters: 15, size: 12, line: 14 },
    row: 47,
    disc: { x: 112, radius: 11 },
    hook: 156,
    tool: { x: 190, width: 120, pad: 8, size: 12 },
    rule: { letters: 50, codeLetters: 40 },
  },
  wide: {
    width: 640,
    fontSize: 13,
    text: { x: 12, width: 214, letters: 29, size: 14, line: 18 },
    row: 50,
    disc: { x: 238, radius: 13 },
    hook: 345,
    tool: { x: 446, width: 194, pad: 12, size: 13.5 },
    rule: { letters: 90, codeLetters: 70 },
  },
} satisfies Record<string, Frame>

/** The marks, drawn around their center in a circle of 7. */
export const FATE_LOOKS = {
  right: {
    path: 'm-3.2 .3 2.3 2.4 4.3-4.9',
    fill: 'fill-success',
    stroke: 'stroke-success',
    text: 'text-success',
  },
  chance: {
    path: 'M-2.1-1.9a2.1 2.1 0 1 1 3.1 1.9Q0 .6 0 1.5M0 3.8v.1',
    fill: 'fill-muted-foreground',
    stroke: 'stroke-muted-foreground',
    text: 'text-muted-foreground',
  },
  slow: {
    path: 'M0-3.6V.4L2.7 2',
    fill: 'fill-muted-foreground',
    stroke: 'stroke-muted-foreground',
    text: 'text-muted-foreground',
  },
  wrong: {
    path: 'm-2.6-2.6 5.2 5.2m0-5.2-5.2 5.2',
    fill: 'fill-destructive',
    stroke: 'stroke-destructive',
    text: 'text-destructive',
  },
} satisfies Record<Fate, Record<'path' | 'fill' | 'stroke' | 'text', string>>

export const FATES = ['right', 'chance', 'slow', 'wrong'] as const

/** The words for what comes in. */
export const KIND_TEXT = {
  message: {
    one: { es: 'mensaje', en: 'message' },
    many: { es: 'mensajes', en: 'messages' },
    each: { es: 'cada mensaje', en: 'each message' },
    a: { es: 'un mensaje', en: 'a message' },
  },
  step: {
    one: { es: 'paso', en: 'step' },
    many: { es: 'pasos', en: 'steps' },
    each: { es: 'cada paso', en: 'each step' },
    a: { es: 'un paso', en: 'a step' },
  },
} satisfies Record<string, Record<string, Localized>>

export const TOOL_ROUTER_TEXT = {
  title: { es: '¿A qué herramienta va?', en: 'Which tool does it go to?' },
  task: {
    es: 'Cambie lo que recibe Claude y mire a qué herramienta llega {each}. Toque {a} para saber por qué fue ahí.',
    en: 'Change what Claude gets and watch which tool {each} goes to. Tap {a} to find out why it went there.',
  },
  changes: { es: 'Cambios', en: 'Changes' },
  heads: { es: '{Many}', en: '{Many}' },
  tools: { es: 'Herramientas', en: 'Tools' },
  foreign: { es: 'De otros agentes', en: 'From other agents' },
  noTool: { es: 'solo texto', en: 'text only' },

  right: { es: 'bien', en: 'right' },
  chance: { es: 'por suerte', en: 'by luck' },
  slow: { es: 'con rodeo', en: 'with a detour' },
  wrong: { es: 'mal', en: 'wrong' },
  tally: { es: '{count} {fate}', en: '{count} {fate}' },
  trips: { es: '{label}: {count}', en: '{label}: {count}' },

  // What a change did, under the drawing.
  better: { es: 'Mejoró el {one} {list}.', en: '{One} {list} got better.' },
  betterMany: {
    es: 'Mejoraron los {many} {list}.',
    en: '{Many} {list} got better.',
  },
  worse: { es: 'Empeoró el {one} {list}.', en: '{One} {list} got worse.' },
  worseMany: {
    es: 'Empeoraron los {many} {list}.',
    en: '{Many} {list} got worse.',
  },
  moved: {
    es: 'El {one} {list} fue a otro lugar, sin mejorar.',
    en: '{One} {list} went somewhere else and is no better.',
  },
  movedMany: {
    es: 'Los {many} {list} fueron a otro lugar, sin mejorar.',
    en: '{Many} {list} went somewhere else and are no better.',
  },
  idle: { es: 'Ningún {one} cambió. {why}', en: 'No {one} moved. {why}' },

  // The picked message.
  went: { es: '{One} {n}, a {tool}', en: '{One} {n}, to {tool}' },
  wentNowhere: {
    es: '{One} {n}, sin herramienta',
    en: '{One} {n}, with no tool',
  },

  // The reading.
  total: {
    es: 'Llegan bien {count} de los {all} {many}.',
    en: '{count} of the {all} {many} go to the right place.',
  },
  totalOne: {
    es: 'Llega bien 1 de los {all} {many}.',
    en: '1 of the {all} {many} goes to the right place.',
  },
  totalNone: {
    es: 'Ninguno de los {all} {many} llega bien.',
    en: 'None of the {all} {many} goes to the right place.',
  },
  totalAll: {
    es: 'Los {all} {many} llegan bien.',
    en: 'All {all} {many} go to the right place.',
  },
  leftWrong: { es: 'Mal: {list}.', en: 'Wrong: {list}.' },
  leftChance: { es: 'Por suerte: {list}.', en: 'By luck: {list}.' },
  leftSlow: { es: 'Con rodeo: {list}.', en: 'With a detour: {list}.' },

  sheet: { es: 'Lo que recibe Claude', en: 'What Claude gets' },
  isNew: { es: 'cambió', en: 'changed' },

  // What the drawing shows, for someone who cannot see it.
  drawing: {
    es: 'Cables desde {each} hasta una herramienta. {rule}. Herramientas: {tools}.',
    en: 'Cables from {each} to a tool. {rule}. Tools: {tools}.',
  },
  ruleNow: { es: '{label}: {text}', en: '{label}: {text}' },
  message: {
    es: '{One} {n}: {text} Va a {tool}: {fate}.',
    en: '{One} {n}: {text} Goes to {tool}: {fate}.',
  },
  messageAlone: {
    es: '{One} {n}: {text} Queda sin herramienta: {fate}.',
    en: '{One} {n}: {text} Gets no tool: {fate}.',
  },

  simulated: {
    es: 'El destino de {each} está escrito de antemano para cada combinación. Claude elige leyendo los nombres y las descripciones, y puede elegir distinto con el mismo texto. Por eso se prueba con muchos casos.',
    en: 'Where {each} goes is written beforehand for every combination. Claude chooses by reading the names and descriptions, and can choose differently with the same text. That is why teams test with many cases.',
  },
} satisfies Record<string, Localized>

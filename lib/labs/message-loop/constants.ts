import type { Localized } from '@/lib/i18n/types'
import type { Move, Sheet } from '@/lib/labs/message-loop/types'

/**
 * A unit is a pixel on a 375px phone, and on a 320px one for the small sheet.
 * The wide one takes over when the lab has room for the customer's phone.
 */
export const SHEETS = {
  small: {
    width: 256,
    head: { height: 24, size: 13, glyph: 0 },
    list: { x: 0, width: 256, pad: 8 },
    row: { height: 16, pitch: 19 },
    hasTools: false,
    hasKind: false,
    card: { width: 224, pad: 10, letters: 37, codeLetters: 22 },
    text: { size: 13, line: 17 },
    code: { size: 12, line: 15 },
    slot: { width: 212, height: 28 },
    screen: {
      width: 256,
      letters: 39,
      lines: 3,
      size: 13,
      line: 17,
      isPhone: false,
    },
  },
  narrow: {
    width: 310,
    head: { height: 26, size: 14, glyph: 18 },
    list: { x: 0, width: 310, pad: 9 },
    row: { height: 16, pitch: 19 },
    hasTools: false,
    hasKind: true,
    card: { width: 272, pad: 11, letters: 40, codeLetters: 34 },
    text: { size: 14, line: 18 },
    code: { size: 12, line: 15 },
    slot: { width: 216, height: 28 },
    screen: {
      width: 310,
      letters: 44,
      lines: 2,
      size: 14,
      line: 18,
      isPhone: false,
    },
  },
  wide: {
    width: 640,
    head: { height: 30, size: 15, glyph: 22 },
    list: { x: 198, width: 442, pad: 11 },
    row: { height: 18, pitch: 22 },
    hasTools: true,
    hasKind: true,
    card: { width: 350, pad: 13, letters: 49, codeLetters: 40 },
    text: { size: 14, line: 19 },
    code: { size: 12, line: 16 },
    slot: { width: 230, height: 30 },
    screen: {
      width: 160,
      letters: 19,
      lines: 6,
      size: 13,
      line: 17,
      isPhone: true,
    },
  },
} satisfies Record<string, Sheet>

/** A check and a cross, drawn around their center. */
export const MARKS = {
  right: 'm-3.8 .4 2.7 2.7 4.9-5.6',
  wrong: 'm-3-3 6 6m0-6-6 6',
} as const

/** The glyph of Claude's side, in a box of 20 by 17. */
export const BUBBLE =
  'M4 0h12a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H10l-5 4v-4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4Z'

export const TONE_STYLES = {
  open: { fill: '', stroke: 'stroke-foreground/50', text: '' },
  right: {
    fill: 'fill-success',
    stroke: 'stroke-success',
    text: 'text-success',
  },
  wrong: {
    fill: 'fill-destructive',
    stroke: 'stroke-destructive',
    text: 'text-destructive',
  },
} as const

/**
 * A choice in the order it happens, in seconds: the response joins the list,
 * the program runs the tools, their results come back along the wires, the list
 * goes out, and Claude's next response arrives with its `stop_reason`.
 */
export const PACES = {
  pack: { duration: 0.35, ease: 'easeOut' },
  wire: { duration: 0.4, delay: 0.3, ease: 'easeInOut' },
  result: { duration: 0.45, delay: 0.3, ease: 'easeInOut' },
  program: { duration: 0.5, delay: 0.25, ease: 'easeInOut' },
  check: { duration: 0.2, delay: 0.75, ease: 'easeOut' },
  send: { duration: 0.6, delay: 0.7, ease: 'easeInOut' },
  claude: { duration: 0.5, delay: 1, ease: 'easeInOut' },
  arrive: { duration: 0.4, delay: 1.1, ease: 'easeOut' },
  reason: { duration: 0.25, delay: 1.4, ease: 'easeOut' },
  ask: { duration: 0.3, delay: 1.6, ease: 'easeOut' },
  act: { duration: 0.25, ease: 'easeOut' },
  show: { duration: 0.35, delay: 0.25, ease: 'easeOut' },
} as const

export const MESSAGE_LOOP_TEXT = {
  title: { es: 'Usted es el programa', en: 'You are the program' },
  task: {
    es: 'Lea cada respuesta de Claude y elija qué hace su programa con ella, hasta que el cliente tenga lo que pidió.',
    en: 'Read each of Claude’s responses and choose what your program does with it, until the customer has what they asked for.',
  },
  goal: {
    es: 'Termine la conversación cuando el cliente ya tenga todo lo que pidió, ni antes ni después.',
    en: 'End the conversation once the customer has everything they asked for, not before and not after.',
  },
  moves: { es: '¿Qué hace su programa?', en: 'What does your program do?' },
  tried: { es: 'ya la probó', en: 'already tried' },

  // Words in the drawing.
  program: { es: 'Su programa', en: 'Your program' },
  message: { es: '1 mensaje', en: '1 message' },
  messages: { es: '{n} mensajes', en: '{n} messages' },
  screen: { es: 'Lo que ve el cliente', en: 'What the customer sees' },
  phone: { es: 'El cliente', en: 'The customer' },

  // What the program does, in its place in the drawing.
  slotOpen: { es: 'Su programa decide', en: 'Your program decides' },
  slotRight: { es: 'Fin del bucle', en: 'End of the loop' },
  slotNotRun: { es: 'sin ejecutar', en: 'not run' },
  slotMissing: {
    es: 'falta uno: error 400',
    en: 'one missing: error 400',
  },
  slotRejected: {
    es: '«Continúe»: error 400',
    en: '“Go on”: error 400',
  },
  slotNothing: { es: 'Nada que ejecutar', en: 'Nothing to run' },
  slotAgain: {
    es: '«Continúe»: otra solicitud',
    en: '“Go on”: one more request',
  },

  // What the program shows when it ends without an answer.
  screenError: {
    es: 'Algo salió mal. Intente más tarde.',
    en: 'Something went wrong. Try again later.',
  },
  screenCut: {
    es: 'No pudimos completar su consulta.',
    en: 'We couldn’t finish your request.',
  },

  // Readings.
  right: { es: 'Correcto.', en: 'Correct.' },
  wrong: { es: 'Incorrecto.', en: 'Not correct.' },
  readStart: {
    es: 'Claude respondió al mensaje del cliente. Su respuesta trae un texto, lo que pide y un `stop_reason`.',
    en: 'Claude answered the customer’s message. Its response has some text, a tool request and a `stop_reason`.',
  },
  readRun: {
    es: '`stop_reason` era `tool_use`: Claude esperaba un resultado. Su programa ejecutó `{tool}`, sumó la respuesta y el resultado a la lista y la envió completa.',
    en: '`stop_reason` was `tool_use`: Claude was waiting for a result. Your program ran `{tool}`, added the response and the result to the list, and sent the whole list.',
  },
  readRunBoth: {
    es: '`stop_reason` era `tool_use`. Su programa ejecutó las dos llamadas y devolvió los dos resultados juntos, en un solo mensaje `user`, cada uno con el id de su llamada.',
    en: '`stop_reason` was `tool_use`. Your program ran both calls and sent the two results back together, in a single `user` message, each with the id of its call.',
  },
  readEnd: {
    es: '`stop_reason` era `end_turn`: Claude había terminado y no pedía ninguna herramienta. Su programa mostró la respuesta y salió del bucle.',
    en: '`stop_reason` was `end_turn`: Claude had finished and asked for no tool. Your program showed the response and left the loop.',
  },
  readEarly: {
    es: '{early} Que haya texto no dice si Claude terminó. Lo dice `stop_reason`, y aquí es `tool_use`.',
    en: '{early} Text doesn’t tell you whether Claude has finished. `stop_reason` does, and here it is `tool_use`.',
  },
  readCap: {
    es: 'Su programa cortó sin ejecutar `{tool}`. Contar vueltas no dice si el trabajo terminó. Un tope sirve de freno de emergencia, y el final normal lo marca `stop_reason`.',
    en: 'Your program stopped without running `{tool}`. Counting rounds doesn’t tell you whether the work is done. A cap is an emergency brake, and `stop_reason` marks the normal end.',
  },
  readRejected: {
    es: 'La API rechaza la lista con un error 400, porque después de un `tool_use` tiene que venir su `tool_result`. «Continúe» no le da a Claude el dato que pidió.',
    en: 'The API rejects the list with a 400 error, because a `tool_use` has to be followed by its `tool_result`. “Go on” doesn’t give Claude what it asked for.',
  },
  readMissing: {
    es: 'La API rechaza la lista con un error 400, porque falta el `tool_result` de la llamada {n}. Los resultados de una misma respuesta vuelven juntos, en un solo mensaje.',
    en: 'The API rejects the list with a 400 error, because the `tool_result` of call {n} is missing. The results of one response go back together, in a single message.',
  },
  readNothing: {
    es: 'Esta respuesta no trae ningún `tool_use`, así que no hay nada que ejecutar. Claude ya terminó y el cliente sigue esperando.',
    en: 'This response has no `tool_use`, so there is nothing to run. Claude has finished and the customer is still waiting.',
  },
  readAgain: {
    es: 'Claude ya terminó: `stop_reason` es `end_turn`. Otra solicitud cuesta tokens y tiempo, y el cliente sigue esperando una respuesta que ya está lista.',
    en: 'Claude has finished: `stop_reason` is `end_turn`. One more request costs tokens and time, and the customer is still waiting for an answer that is ready.',
  },

  // What the drawing shows, for someone who cannot see it.
  drawing: {
    es: 'La lista que su programa envía a Claude tiene {count}. {response} {slot} {screen}',
    en: 'The list your program sends to Claude has {count}. {response} {slot} {screen}',
  },
  response: {
    es: 'Respuesta {n} de Claude: {text} {calls}. Su stop_reason es {reason}.',
    en: 'Claude’s response {n}: {text} {calls}. Its stop_reason is {reason}.',
  },
  asks: { es: 'Pide {calls}', en: 'It asks for {calls}' },
  asksNothing: { es: 'No pide herramientas', en: 'It asks for no tools' },
  call: { es: '{tool} {input}, id {n}', en: '{tool} {input}, id {n}' },
  tiedResult: {
    es: 'Resultado de la llamada {n}: {result}',
    en: 'Result of call {n}: {result}',
  },
  slotSays: { es: 'Su programa: {text}.', en: 'Your program: {text}.' },
  callsOf: { es: 'llamada {n}', en: 'call {n}' },
  waits: {
    es: 'El cliente espera una respuesta.',
    en: 'The customer is waiting for an answer.',
  },
  sees: {
    es: 'El cliente lee: {text}',
    en: 'The customer reads: {text}',
  },

  simulated: {
    es: 'Las respuestas de Claude y de las herramientas están escritas de antemano. Los id son números cortos, y los de la API son como toolu_01A09q90. Un programa de verdad también atiende los otros valores de stop_reason, como max_tokens y refusal.',
    en: 'Claude’s responses and the tools’ answers are written beforehand. The ids are short numbers, and the API’s look like toolu_01A09q90. A real program also handles the other values of stop_reason, such as max_tokens and refusal.',
  },
} satisfies Record<string, Localized>

/** The buttons. They say what the program does and not if it is right. */
export const MOVE_TEXT = {
  run: {
    es: 'Ejecutar las herramientas y devolver los resultados',
    en: 'Run the tools and send the results back',
  },
  end: {
    es: 'Mostrar el texto al cliente y terminar',
    en: 'Show the customer the text and finish',
  },
  continue: {
    es: 'Enviar «continúe» a Claude',
    en: 'Send Claude “go on”',
  },
  partial: {
    es: 'Ejecutar solo la primera llamada',
    en: 'Run only the first call',
  },
  cap: {
    es: 'Terminar: ya van {n} vueltas',
    en: 'Finish: that’s {n} rounds already',
  },
} satisfies Record<Move, Localized>

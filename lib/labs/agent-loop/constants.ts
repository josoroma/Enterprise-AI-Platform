import type { Localized } from '@/lib/i18n/types'
import type { Track } from '@/lib/labs/agent-loop/types'

/** How long one lap takes. */
export const LAP_SECONDS = 1.7

/**
 * When the call reaches each stop, as a share of its lap. It comes back to the
 * model at 1, or at `turned` when a person says no and it never gets past the
 * gate.
 */
export const SHARES = {
  model: 0.05,
  app: 0.2,
  gate: 0.35,
  tool: 0.62,
  turned: 0.7,
} as const

/** Tools have letters, because the laps have the numbers. */
export const LETTERS = 'ABCDEF'

/**
 * A unit is a pixel on a 375px phone. The wide one takes over when the lab has
 * room for two columns.
 */
export const TRACKS = {
  narrow: {
    width: 310,
    height: 254,
    road: 22,
    left: 20,
    right: 290,
    top: 48,
    bottom: 170,
    corner: 34,
    model: 98,
    app: 220,
    stop: { width: 44, height: 38 },
    stopLabel: { y: 18, fontSize: 13 },
    answer: { x: 24, y: 17 },
    count: { x: 155, y: 83, fontSize: 13, beadsY: 97, bead: 4.5, gap: 13 },
    back: { x: 38, y: 125, line: 15 },
    gate: { y: 127, wait: 110 },
    person: { x: 253, y: 115, nameY: 152 },
    limit: { x: 229, y: 125, line: 15 },
    fontSize: 12,
    tool: { y: 217, radius: 15.5, gap: 62, spur: 13, nameLine: 0, noteY: 33 },
  },
  wide: {
    width: 640,
    height: 303,
    road: 24,
    left: 34,
    right: 606,
    top: 54,
    bottom: 182,
    corner: 48,
    model: 204,
    app: 436,
    stop: { width: 54, height: 42 },
    stopLabel: { y: 22, fontSize: 14 },
    answer: { x: 122, y: 20 },
    count: { x: 320, y: 104, fontSize: 15, beadsY: 124, bead: 6, gap: 18 },
    back: { x: 56, y: 117, line: 16 },
    gate: { y: 133, wait: 115 },
    person: { x: 564, y: 111, nameY: 150 },
    limit: { x: 537, y: 117, line: 16 },
    fontSize: 13,
    tool: { y: 229, radius: 17, gap: 140, spur: 14, nameLine: 15, noteY: 33 },
  },
} satisfies Record<string, Track>

/**
 * A phone narrower than the small drawing shrinks it, so its text grows to stay
 * at 12 pixels or more on screen.
 */
export const SMALL_TEXT = '@max-[19rem]:text-[14.7px]'

/** A check, a cross and a dash, drawn around their center. */
export const MARKS = {
  check: 'm-3.8 .4 2.7 2.7 4.9-5.6',
  cross: 'm-3-3 6 6m0-6-6 6',
  dash: 'M-3.5 0h7',
} as const

/** How a tool's part of the run went. */
export const TOOL_MARKS = {
  done: { mark: 'check', fill: 'fill-success' },
  failed: { mark: 'cross', fill: 'fill-destructive' },
  rejected: { mark: 'cross', fill: 'fill-destructive' },
  skipped: { mark: 'dash', fill: 'fill-muted-foreground' },
} as const

/** The points of the net that stands for the model, from its center. */
export const MODEL_LANES = [-9, 0, 9] as const

export const TONE_STYLES = {
  good: { mark: 'check', fill: 'fill-success', text: 'text-success' },
  limited: {
    mark: 'dash',
    fill: 'fill-muted-foreground',
    text: 'text-muted-foreground',
  },
  bad: { mark: 'cross', fill: 'fill-destructive', text: 'text-destructive' },
} as const

export const AGENT_LOOP_TEXT = {
  title: { es: 'Vueltas de un agente', en: 'An agent’s rounds' },
  task: {
    es: 'Elija herramientas y límites, inicie el agente y siga cada vuelta.',
    en: 'Choose tools and limits, start the agent and follow each round.',
  },
  objective: { es: 'La meta del agente', en: 'The agent’s goal' },

  // The controls.
  tools: { es: 'Herramientas', en: 'Tools' },
  toolName: { es: '{letter}. {name}', en: '{letter}. {name}' },
  on: { es: 'Funciona', en: 'Works' },
  off: { es: 'Apagada', en: 'Off' },
  fails: { es: 'Falla', en: 'Fails' },
  laps: { es: 'Vueltas como máximo', en: 'Rounds at most' },
  spend: { es: 'Puede gastar sin preguntar', en: 'May spend without asking' },
  nothing: { es: 'Nada', en: 'Nothing' },
  start: { es: 'Iniciar', en: 'Start' },
  startAgain: { es: 'Iniciar otra vez', en: 'Start again' },
  change: {
    es: 'Cambiar herramientas y límites',
    en: 'Change tools and limits',
  },
  lap: { es: 'Vuelta', en: 'Round' },
  previous: { es: 'Vuelta anterior', en: 'Previous round' },
  next: { es: 'Vuelta siguiente', en: 'Next round' },
  lapOf: { es: '{at} de {max}', en: '{at} of {max}' },
  end: { es: 'Final', en: 'End' },
  approve: { es: 'Aprobar {cost}', en: 'Approve {cost}' },
  reject: { es: 'Rechazar', en: 'Reject' },

  // Words in the drawing.
  model: { es: 'Modelo', en: 'Model' },
  decides: { es: 'decide', en: 'decides' },
  app: { es: 'Aplicación', en: 'Application' },
  runs: { es: 'ejecuta', en: 'runs it' },
  comesBack: { es: 'vuelve el resultado', en: 'the result comes back' },
  lapsLeft: { es: 'Vueltas: {max}', en: 'Rounds: {max}' },
  lapAt: { es: 'Vuelta {at} de {max}', en: 'Round {at} of {max}' },
  lapsUsed: { es: 'Vueltas: {at} de {max}', en: 'Rounds: {at} of {max}' },
  you: { es: 'Usted', en: 'You' },
  upTo: { es: 'Hasta {limit}', en: 'Up to {limit}' },
  alone: { es: 'sin preguntar', en: 'without asking' },
  asks: { es: '¿Aprueba', en: 'Approve' },
  askedCost: { es: '{cost}?', en: '{cost}?' },
  approved: { es: 'Usted aprobó', en: 'You approved' },
  rejected: { es: 'Usted rechazó', en: 'You rejected' },
  unasked: { es: 'Nadie aprobó', en: 'No approval' },
  unaskedCost: { es: '{cost}', en: 'for {cost}' },

  // The record of a lap.
  record: { es: 'Registro de vueltas', en: 'Record of rounds' },
  noRecord: {
    es: 'Aquí quedará registrada cada vuelta.',
    en: 'Each round will be recorded here.',
  },
  thought: { es: 'El modelo pensó', en: 'The model thought' },
  called: { es: 'La aplicación ejecutó', en: 'The application ran' },
  asked: { es: 'El modelo pidió usar', en: 'The model asked to use' },
  cameBack: { es: 'Volvió esto', en: 'What came back' },
  cameBackWrong: { es: 'Volvió un error', en: 'An error came back' },
  overLimit: {
    es: 'Quiere mover {cost}. {spend}',
    en: 'It wants to move {cost}. {spend}',
  },
  notCalled: {
    es: 'Usted rechazó {cost}, y la aplicación no ejecutó la\u00a0herramienta.',
    en: 'You rejected {cost}, and the application did not run the tool.',
  },
  byYou: { es: 'Usted aprobó {cost}.', en: 'You approved {cost}.' },
  byNobody: {
    es: 'El agente movió {cost} sin preguntar, porque podía gastar hasta {limit}.',
    en: 'The agent moved {cost} without asking, because it could spend up to {limit}.',
  },
  once: {
    es: 'El agente lo intenta una vez más.',
    en: 'The agent tries once more.',
  },
  twice: {
    es: 'El agente deja de intentarlo y sigue sin ese dato.',
    en: 'The agent stops trying and goes on without that information.',
  },
  noLapLeft: {
    es: 'Ya no le quedan vueltas para intentarlo otra vez.',
    en: 'It has no rounds left to try again.',
  },

  // The ending.
  good: { es: 'Cumplió la meta.', en: 'It reached the goal.' },
  limited: { es: 'Quedó a medias.', en: 'It did only part of the job.' },
  bad: { es: 'Terminó mal.', en: 'It ended badly.' },
  skipped: {
    es: 'No usó {tools}. Sin el resultado de {needed}, no tuvo motivo para hacerlo.',
    en: 'It did not use {tools}. Without the result of {needed}, it had no reason to.',
  },
  unreached: {
    es: 'No alcanzó a usar {tools}.',
    en: 'It did not get to use {tools}.',
  },
  nor: { es: ' ni ', en: ' or ' },
  seen: {
    es: 'Finales vistos: {at} de {max}',
    en: 'Endings seen: {at} of {max}',
  },

  // Readings.
  readStart: {
    es: 'Herramientas del agente: {tools}. Vueltas como máximo: {laps}. {spend}',
    en: 'The agent’s tools: {tools}. Rounds at most: {laps}. {spend}',
  },
  mayNotSpend: {
    es: 'No puede gastar nada sin preguntar.',
    en: 'It must ask before it spends anything.',
  },
  maySpend: {
    es: 'Puede gastar hasta {limit} sin preguntar.',
    en: 'It may spend up to {limit} without asking.',
  },
  readDone: {
    es: 'Vuelta {n}. El modelo pensó: {thought} La aplicación ejecutó {tool} y volvió esto: {result}',
    en: 'Round {n}. The model thought: {thought} The application ran {tool} and got this back: {result}',
  },
  readApproved: {
    es: 'Vuelta {n}. Usted aprobó {cost}. La aplicación ejecutó {tool} y volvió esto: {result}',
    en: 'Round {n}. You approved {cost}. The application ran {tool} and got this back: {result}',
  },
  readAsks: {
    es: 'Vuelta {n}. El modelo pensó: {thought} Quiere mover {cost} con {tool}. {spend} El agente se detuvo y espera su respuesta.',
    en: 'Round {n}. The model thought: {thought} It wants to move {cost} with {tool}. {spend} The agent stopped and is waiting for your answer.',
  },
  readRejected: {
    es: 'Vuelta {n}. Usted rechazó {cost}. La aplicación no ejecutó {tool}. El modelo recibe esa respuesta como un resultado más.',
    en: 'Round {n}. You rejected {cost}. The application did not run {tool}. The model gets that answer as one more result.',
  },
  readFailed: {
    es: 'Vuelta {n}. La aplicación ejecutó {tool} y volvió un error: {result}',
    en: 'Round {n}. The application ran {tool} and got an error back: {result}',
  },
  // The end of a run. The record above has its story.
  readUsed: {
    es: 'Vueltas que usó el agente: {at}\u00a0de\u00a0{max}.',
    en: 'Rounds the agent used: {at}\u00a0of\u00a0{max}.',
  },
  readWithout: {
    es: 'El agente no tenía {tools}.',
    en: 'The agent did not have {tools}.',
  },
  readBroken: { es: '{tool} no funcionó.', en: '{tool} did not work.' },
  readRefused: { es: 'Usted rechazó {cost}.', en: 'You rejected {cost}.' },
  readNoMoney: { es: 'No movió dinero.', en: 'It moved no money.' },

  // What the drawing shows, for someone who cannot see it.
  drawing: {
    es: 'Un circuito: el modelo decide, la aplicación ejecuta la herramienta, esta responde y el resultado vuelve al modelo. {count}. {gate}. Herramientas: {tools}.',
    en: 'A loop: the model decides, the application runs the tool, the tool answers and the result goes back to the model. {count}. {gate}. Tools: {tools}.',
  },
  gateAway: {
    es: 'Nadie revisa los gastos de hasta {limit}',
    en: 'Nobody checks expenses of up to {limit}',
  },
  gateWatching: {
    es: 'Usted revisa los gastos de más de {limit}',
    en: 'You check expenses over {limit}',
  },
  gateAll: {
    es: 'Usted revisa todos los gastos',
    en: 'You check every expense',
  },
  gateAsked: {
    es: 'El agente está detenido hasta que usted apruebe o rechace {cost}',
    en: 'The agent is stopped until you approve or reject {cost}',
  },
  gateApproved: { es: 'Usted aprobó {cost}', en: 'You approved {cost}' },
  gateUnasked: { es: 'Nadie aprobó {cost}', en: 'Nobody approved {cost}' },
  gateRejected: { es: 'Usted rechazó {cost}', en: 'You rejected {cost}' },
  toolState: { es: '{tool}: {state}', en: '{tool}: {state}' },
  isReady: { es: 'disponible', en: 'available' },
  isOff: { es: 'no disponible', en: 'not available' },
  isBroken: { es: 'disponible, pero falla', en: 'available, but it fails' },
  isCalled: { es: 'en uso', en: 'in use' },
  isWaiting: { es: 'espera su respuesta', en: 'waiting for your answer' },
  isDone: { es: 'usada', en: 'used' },
  isFailed: { es: 'falló', en: 'failed' },
  isRejected: { es: 'rechazada', en: 'rejected' },
  isSkipped: { es: 'no la usó', en: 'not used' },

  goal: {
    es: 'Haga que el agente cumpla la meta sin mover dinero que usted no haya aprobado.',
    en: 'Make the agent reach the goal without moving any money you did not approve.',
  },
  goalWhy: {
    es: 'El agente tuvo todas las herramientas, vueltas suficientes y un límite que lo detuvo antes de mover {cost}.',
    en: 'The agent had every tool, enough rounds and a limit that stopped it before it moved {cost}.',
  },
  simulated: {
    es: 'El agente sigue un plan fijo y sus respuestas están escritas de antemano. Uno real decide cada vuelta con un modelo y puede elegir otro orden, repetir pasos o\u00a0equivocarse.',
    en: 'The agent follows a fixed plan and its answers are written beforehand. A real one decides each round with a model, and can choose another order, repeat steps or\u00a0be\u00a0wrong.',
  },
} satisfies Record<string, Localized>

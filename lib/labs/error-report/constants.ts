import type { Localized } from '@/lib/i18n/types'
import type { Frame } from '@/lib/labs/error-report/types'

/** How long one trip takes, and each time it goes back and tries again. */
export const TRIP_SECONDS = { first: 0.9, again: 0.5 } as const

/**
 * A unit is a pixel on a 375px phone, where the roads are over the result. The
 * wide one stands beside it when the lab has room for two columns.
 */
export const FRAMES = {
  narrow: {
    width: 310,
    top: 22,
    gap: 40,
    agent: { x: 35, size: 34, nameY: -29 },
    entry: 'bottom',
    lead: 10,
    bend: 96,
    barrier: 103,
    node: { x: 126, radius: 13 },
    textX: 145,
    road: 11,
    fontSize: 13,
    noteSize: 12,
  },
  wide: {
    width: 400,
    top: 27,
    gap: 59,
    agent: { x: 46, size: 42, nameY: 38 },
    entry: 'left',
    lead: 6,
    bend: 130,
    barrier: 142,
    node: { x: 174, radius: 16 },
    textX: 200,
    road: 14,
    fontSize: 15,
    noteSize: 14,
  },
} satisfies Record<string, Frame>

/**
 * A phone narrower than the small drawing shrinks it, so its text grows to stay
 * at 12 pixels or more on screen.
 */
export const SMALL_TEXT = '@max-[19rem]:text-[14.8px]'

/** How many teeth the torn end of the paper has. */
export const TEETH = 22

/** The points of the net that stands for a model, as shares of its box. */
export const LANES = [-0.22, 0, 0.22] as const

/** Each glyph on a 20 by 20 square, from its center. */
export const GLYPHS = {
  accept: 'm-5 .5 3.5 3.5 6.5-7.5',
  repeat: 'M5.4 1.5A5.6 5.6 0 1 1 3.9-4L5.6-2.3M5.9-6v3.9H2',
  edit: 'M-5.5 5.5l.8-3.4L2.6-5.4a1.5 1.5 0 0 1 2.1 0l.7.7a1.5 1.5 0 0 1 0 2.1L-2.1 4.7z',
  explain:
    'M-4-5.5h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H-.5L-3.5 5.7V2.5H-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z',
  person:
    'M0-5.8a2.8 2.8 0 1 1 0 5.6a2.8 2.8 0 1 1 0-5.6M-5.5 6a5.5 4 0 0 1 11 0',
  stop: 'M-2.3-5.6h4.6l3.3 3.3v4.6L2.3 5.6h-4.6l-3.3-3.3v-4.6zM-2.6 0h5.2',
  detour: 'M-5.5 4h1.8C0 4-1-3.5 2.5-3.5H5M2.6-6 5.2-3.5 2.6-1',
} as const

/** A check, a cross and a dash, drawn around their center. */
export const TONES = {
  good: { mark: 'm-3.4 .3 2.4 2.4 4.4-5', fill: 'fill-success' },
  half: { mark: 'M-3.2 0h6.4', fill: 'fill-muted-foreground' },
  bad: { mark: 'm-2.7-2.7 5.4 5.4m0-5.4-5.4 5.4', fill: 'fill-destructive' },
} as const

export const ERROR_REPORT_TEXT = {
  title: {
    es: 'Un error que se explica',
    en: 'An error that explains itself',
  },
  cases: { es: 'Lo que pasó de verdad', en: 'What really happened' },
  without: { es: 'Sin dato', en: 'Left out' },
  another: { es: 'Resolver otro caso', en: 'Solve another case' },
  isTrue: { es: 'Es lo que pasó', en: 'What happened' },
  isFalse: { es: 'No fue eso', en: 'Not what happened' },

  good: { es: 'Reaccionó bien.', en: 'A good move.' },
  half: { es: 'Acertó a medias.', en: 'Only half right.' },
  bad: { es: 'Reaccionó mal.', en: 'A bad move.' },
  closedBy: { es: 'Lo cierra', en: 'Closed by' },

  drawing: {
    es: '{name} recibe el resultado y tiene {total} caminos. Abiertos: {open}. Cerrados: {closed}. Toma este: {move}. {verdict}',
    en: '{name} gets the result and has {total} roads. Open: {open}. Closed: {closed}. It takes this one: {move}. {verdict}',
  },
  closedRoad: { es: '{road} ({field})', en: '{road} ({field})' },
  story: {
    es: '{name}: {move}. {verdict} {why} {reader}: {says}',
    en: '{name}: {move}. {verdict} {why} {reader}: {says}',
  },

  flagOn: { es: '{name}: {on}', en: '{name}: {on}' },
  flagOff: { es: 'Con {name}: {off}', en: 'With {name}: {off}' },
  flagGone: { es: 'Sin {name}', en: 'Without {name}' },

  // Readings. `{agent}` is who gets the result.
  unmarkedGood: {
    es: '{flag}, el resultado cuenta como bueno, y esta vez lo era.',
    en: '{flag}, the result counts as good, and this time it was.',
  },
  unmarkedBad: {
    es: '{flag}, el resultado cuenta como bueno. Nada le dice {toAgent} que algo falló.',
    en: '{flag}, the result counts as good. Nothing tells {toAgent} that something failed.',
  },
  flagLie: {
    es: '{flag} dice que algo falló, y nada falló. Eso cierra el camino que servía.',
    en: '{flag} says that something failed, and nothing did. That closes the road that fits.',
  },
  lie: {
    es: '{field}: {code} dice {means}, y no fue eso lo que pasó.',
    en: '{field}: {code} says {means}, and that is not what happened.',
  },
  blocked: {
    es: 'Eso cierra el camino que servía.',
    en: 'That closes the road that fits.',
  },
  habit: {
    es: 'Quedan {open} caminos abiertos. El resultado no responde {asks}, y {agent} toma el de costumbre.',
    en: '{open} roads are open. The result does not answer {asks}, so {agent} takes its usual one.',
  },
  luck: {
    es: 'Quedan {open} caminos abiertos. {Agent} toma el de costumbre. Es el que servía, pero no lo sabe, y lo recorre a ciegas.',
    en: '{open} roads are open. {Agent} takes its usual one. It is the one that fits, but nothing says so, and it goes in blind.',
  },
  told: {
    es: '{detail} le indicó el camino, y acertó. Quedan {open} abiertos, y otro día puede tomar uno que no sirve.',
    en: '{detail} pointed the way, and it worked. {open} roads are still open, and another day it may take a wrong one.',
  },
  bare: {
    es: 'Queda un solo camino, el que servía. Falta {detail}: {agent} sabe qué hacer, pero no cómo.',
    en: 'One road is open, the one that fits. {detail} is missing: {agent} knows what to do, but not how.',
  },
  incomplete: {
    es: 'Queda un solo camino, el que servía. Todavía falta {field}, que responde {asks}.',
    en: 'One road is open, the one that fits. {field} is still missing. It answers {asks}.',
  },
  solved: {
    es: 'Queda un solo camino abierto, y el resultado dice cómo seguirlo.',
    en: 'One road is open, and the result says how to take it.',
  },

  goal: {
    es: 'Logre que {agent} reaccione bien en los {cases} casos. Resueltos: {done}.',
    en: 'Get {agent} to make a good move in all {cases} cases. Solved: {done}.',
  },
} satisfies Record<string, Localized>

/** The words that change with who answers whom. */
export const SIDES = {
  tool: {
    task: {
      es: 'Elija un caso y decida qué devuelve la herramienta. El agente solo ve ese resultado.',
      en: 'Choose a case and decide what the tool returns. The agent sees only that result.',
    },
    sender: { es: 'Resultado de', en: 'Result of' },
    name: { es: 'Agente', en: 'Agent' },
    agent: { es: 'el agente', en: 'the agent' },
    toAgent: { es: 'al agente', en: 'the agent' },
    failed: { es: 'Sí, la llamada falló', en: 'Yes, the call failed' },
    worked: { es: 'La llamada funcionó', en: 'The call worked' },
    today: {
      es: 'Hoy la herramienta responde lo mismo a cualquier problema.',
      en: 'Today the tool gives the same answer to any problem.',
    },
    simulated: {
      es: 'El agente sigue una regla fija y cada final está escrito de antemano. Un modelo real puede acertar con menos datos, o equivocarse con todos.',
      en: 'The agent follows a fixed rule, and every ending is written beforehand. A real model can get it right with less information, or wrong with all of it.',
    },
  },
  subagent: {
    task: {
      es: 'Elija un caso y decida qué informa el subagente. El coordinador solo ve ese informe.',
      en: 'Choose a case and decide what the subagent reports. The coordinator sees only that.',
    },
    sender: { es: 'Informe de', en: 'Report from' },
    name: { es: 'Coordinador', en: 'Coordinator' },
    agent: { es: 'el coordinador', en: 'the coordinator' },
    toAgent: { es: 'al coordinador', en: 'the coordinator' },
    failed: { es: 'Sí, la búsqueda falló', en: 'Yes, the search failed' },
    worked: { es: 'La búsqueda funcionó', en: 'The search worked' },
    today: {
      es: 'Hoy el subagente informa lo mismo ante cualquier problema.',
      en: 'Today the subagent reports any problem the same way.',
    },
    simulated: {
      es: 'El coordinador sigue una regla fija y cada final está escrito de antemano. Un modelo real puede acertar con menos datos, o equivocarse con todos.',
      en: 'The coordinator follows a fixed rule, and every ending is written beforehand. A real model can get it right with less information, or wrong with all of it.',
    },
  },
} satisfies Record<string, Record<string, Localized>>

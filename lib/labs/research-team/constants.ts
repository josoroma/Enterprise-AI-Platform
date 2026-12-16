import type { Localized } from '@/lib/i18n/types'
import type { Board } from '@/lib/labs/research-team/types'

/** In the order the reader goes through them. */
export const STAGES = ['report', 'division', 'gaps', 'question'] as const

/** What may have left the first report with holes. The second one did. */
export const BLAMES = ['searches', 'division', 'writing'] as const

export const CALLS = ['one', 'two', 'all'] as const

/** Sources that complete a part. Each takes one search. */
export const NEED = 3

/** The searches one subagent can make, and the parts they are enough for. */
export const BUDGET = 12
export const REACH = BUDGET / NEED

/** Searches a subagent spends before it starts, because it knows nothing. */
export const ORIENTATION = 2

export const LETTERS = 'ABCD'

/** The name of a part on the map. */
export const NAME_CHARACTERS = 12
export const NAME_LINES = 2

/** How long a brief, a new text and a whole round take. */
export const SECONDS = { give: 0.55, write: 0.9, round: 2.4 } as const

/**
 * When the briefs have arrived and the searches are over, as shares of a round,
 * and how long a source takes to come back.
 */
export const SHARES = { out: 0.22, search: 0.5, trip: 0.3 } as const

/**
 * How far each corner of the map is from a regular grid, as a share of a part.
 * It makes the parts look like the districts of a place.
 */
export const BENDS = [
  [
    [0, 0.07],
    [0.02, 0],
    [-0.02, 0.05],
    [0, 0.01],
  ],
  [
    [0.02, 0],
    [0.05, 0.06],
    [-0.04, -0.05],
    [0, 0.05],
  ],
  [
    [0, 0.04],
    [-0.05, -0.04],
    [0.05, 0.05],
    [-0.02, -0.03],
  ],
  [
    [0.01, -0.02],
    [0.03, 0],
    [-0.03, -0.05],
    [0, 0],
  ],
] as const

/**
 * A unit is a pixel on a 375px phone. The wide one takes over when the lab has
 * room for the map beside the team.
 */
export const BOARDS = {
  narrow: {
    width: 310,
    height: 372,
    isWide: false,
    fontSize: 12,
    line: 15,
    title: { x: 2, y: 13, fontSize: 13 },
    map: { x: 2, y: 27, width: 306, height: 213 },
    corner: 12,
    badge: 8.5,
    dots: { y: 21, pitch: 7, radius: 2.5, gap: 6 },
    hub: { x: 155, y: 270, width: 104, height: 30 },
    done: { x: 4, y: 267, fontSize: 16, line: 16, anchor: 'start' },
    cost: { x: 306, y: 267, fontSize: 16, line: 16, anchor: 'end' },
    team: { from: 52, to: 258, across: 330, radius: 19, label: 34 },
  },
  wide: {
    width: 640,
    height: 312,
    isWide: true,
    fontSize: 13.5,
    line: 17,
    title: { x: 2, y: 15, fontSize: 15 },
    map: { x: 2, y: 32, width: 406, height: 276 },
    corner: 15,
    badge: 10,
    dots: { y: 24, pitch: 8, radius: 3, gap: 7 },
    hub: { x: 490, y: 170, width: 106, height: 36 },
    done: { x: 490, y: 100, fontSize: 24, line: 18, anchor: 'middle' },
    cost: { x: 490, y: 236, fontSize: 24, line: 18, anchor: 'middle' },
    team: { from: 62, to: 262, across: 602, radius: 21, label: 38 },
  },
} satisfies Record<string, Board>

/** A phone narrower than the small drawing shrinks it, so its text grows. */
export const SMALL_TEXT = '@max-[19rem]:text-[14.7px]'

/** A check and a cross, drawn around their center. */
export const MARKS = {
  check: 'm-3.4 .3 2.4 2.4 4.4-5',
  repeated: 'm-2.1-2.1 4.2 4.2m0-4.2-4.2 4.2',
} as const

export const RESEARCH_TEAM_TEXT = {
  title: {
    es: 'Reparto de una investigación',
    en: 'Splitting up the research',
  },
  task: {
    es: 'Reparta un tema entre varios subagentes y vea qué partes llegan al informe.',
    en: 'Split a topic among several subagents and see which parts reach the report.',
  },

  // The stages.
  stages: { es: 'Etapas', en: 'Stages' },
  stageName: { es: '{n}. {name}', en: '{n}. {name}' },
  stageSolved: { es: '{name} (resuelta)', en: '{name} (solved)' },
  report: { es: 'El primer informe', en: 'The first report' },
  division: { es: 'Repartir otra vez', en: 'Splitting it again' },
  gaps: { es: 'La segunda vuelta', en: 'The second round' },
  question: { es: 'Una pregunta corta', en: 'A short question' },

  // What each one says and asks. The first and the last take their story from
  // the settings.
  divisionStory: {
    es: 'El coordinador vuelve a dividir el tema. Cada parte necesita {need} búsquedas y un subagente hace hasta {budget}.',
    en: 'The coordinator splits the topic again. Each part needs {need} searches, and a subagent makes up to {budget}.',
  },
  gapsStory: {
    es: 'Al leer la síntesis, el coordinador ve dos partes a medias. {weak}',
    en: 'Reading the synthesis, the coordinator sees two parts half done. {weak}',
  },
  weakPart: { es: '{part}: {found}.', en: '{part}: {found}.' },
  reportAsk: {
    es: '¿Qué dejó vacías las otras partes?',
    en: 'What left the other parts empty?',
  },
  divisionAsk: {
    es: 'Elija un subagente y toque en el mapa las partes que buscará.',
    en: 'Choose a subagent and tap the parts it will search on the map.',
  },
  gapsAsk: {
    es: 'Elija un subagente y toque lo que hay que buscar otra vez.',
    en: 'Choose a subagent and tap what has to be searched again.',
  },
  questionAsk: {
    es: '¿A cuántos subagentes llama el coordinador?',
    en: 'How many subagents does the coordinator call?',
  },
  right: { es: 'correcto', en: 'right' },
  wrong: { es: 'incorrecto', en: 'wrong' },

  // The answers.
  blameSearches: { es: 'Las búsquedas', en: 'The searches' },
  blameDivision: { es: 'La división', en: 'The split' },
  blameWriting: { es: 'La redacción', en: 'The writing' },
  callOne: { es: 'A uno', en: 'One' },
  callTwo: { es: 'A dos', en: 'Two' },
  callAll: { es: 'A todos', en: 'All of them' },

  // The buttons below the map.
  send: { es: 'Enviar los encargos', en: 'Send the briefs' },
  next: { es: 'Siguiente', en: 'Next' },

  // Words in the drawing.
  coordinator: { es: 'Coordinador', en: 'Coordinator' },
  agent: { es: 'Subagente {letter}', en: 'Subagent {letter}' },
  team: { es: 'Subagentes', en: 'Subagents' },
  map: { es: 'Partes del tema', en: 'Parts of the topic' },
  ofAll: { es: '{n} de {total}', en: '{n} of {total}' },
  assigned: { es: 'repartidas', en: 'assigned' },
  complete: { es: 'completas', en: 'complete' },
  called: { es: 'subagentes', en: 'subagents' },
  calledOne: { es: 'subagente', en: 'subagent' },
  searches: { es: 'búsquedas', en: 'searches' },
  partsOne: { es: '1 parte', en: '1 part' },
  partsMany: { es: '{n} partes', en: '{n} parts' },
  partsNone: { es: 'libre', en: 'free' },
  keyFound: { es: 'fuente', en: 'source' },
  keyMissing: { es: 'falta', en: 'missing' },
  keyRepeated: { es: 'repetida o de más', en: 'repeated or extra' },

  // What a part says to someone who cannot see it.
  partState: { es: '{part}: {state}', en: '{part}: {state}' },
  stateNobody: { es: 'sin subagente', en: 'no subagent' },
  statePlanned: { es: 'la buscará {owners}', en: '{owners} will search it' },
  stateDouble: {
    es: 'la buscarán {owners}, repetida',
    en: '{owners} will search it, repeated',
  },
  stateEmpty: { es: 'vacía', en: 'empty' },
  stateFound: {
    es: '{n} de {need} fuentes',
    en: '{n} of {need} sources',
  },
  stateRepeated: { es: '{n} repetidas', en: '{n} repeated' },
  stateAnswer: { es: 'aquí está la respuesta', en: 'the answer is here' },
  stateNeedless: { es: 'no hacía falta', en: 'not needed' },
  agentParts: {
    es: 'Subagente {letter}: {parts}',
    en: 'Subagent {letter}: {parts}',
  },
  drawing: {
    es: 'Mapa de «{topic}». El coordinador está entre el mapa y los subagentes. {parts}. {tally}.',
    en: 'Map of “{topic}”. The coordinator is between the map and the subagents. {parts}. {tally}.',
  },
  tally: {
    es: '{done} {doneLabel}, {cost} {costLabel}',
    en: '{done} {doneLabel}, {cost} {costLabel}',
  },

  // Readings: the first report.
  readReport: {
    es: 'El informe cubre {n} de {total} partes y costó {cost} búsquedas. Cada punto es una fuente, y con {need} una parte queda completa.',
    en: 'The report covers {n} of {total} parts and cost {cost} searches. Each dot is a source, and {need} complete a part.',
  },
  readSearches: {
    es: 'Cada subagente buscó otra vez en lo suyo y encontró lo mismo, ahora con {cost} búsquedas. Su parte ya estaba bien hecha. Las otras {n} siguen vacías.',
    en: 'Each subagent searched its own part again and found the same, now with {cost} searches. Its part was already done well. The other {n} are still empty.',
  },
  readWriting: {
    es: 'La redacción solo puede usar lo que volvió de las búsquedas. El informe dice lo mismo con otras palabras y las otras {n} partes siguen vacías.',
    en: 'The writing can use only what came back from the searches. The report says the same in other words, and the other {n} parts are still empty.',
  },
  readDivision: {
    es: '{narrow} Las otras {n} partes no estaban en ningún encargo, y por eso nadie las buscó.',
    en: '{narrow} The other {n} parts were in nobody’s brief, so nobody searched them.',
  },

  // Readings: dividing the topic.
  readFailed: {
    es: 'Este es el reparto que falló: {n} partes no tienen subagente, y en {doubles} se repite el trabajo.',
    en: 'This is the split that failed: {n} parts have no subagent, and the work on {doubles} is repeated.',
  },
  given: { es: '{agent} buscará {part}.', en: '{agent} will search {part}.' },
  taken: {
    es: '{agent} ya no buscará {part}.',
    en: '{agent} will no longer search {part}.',
  },
  wouldSkim: {
    es: 'Con {n} partes, {agent} haría solo {each} de las {need} búsquedas que necesita cada una, y quedarían a medias.',
    en: 'With {n} parts, {agent} would make only {each} of the {need} searches each one needs, and they would be half done.',
  },
  wouldRepeat: {
    es: 'En {part}, {owners} leerían las mismas fuentes: {n} búsquedas repetidas.',
    en: 'In {part}, {owners} would read the same sources: {n} repeated searches.',
  },
  oneLeft: {
    es: 'Queda 1 parte sin subagente.',
    en: '1 part still has no subagent.',
  },
  manyLeft: {
    es: 'Quedan {n} partes sin subagente.',
    en: '{n} parts still have no subagent.',
  },
  ready: {
    es: 'Cada parte tiene un solo subagente. Son {cost} búsquedas: {need} por parte y {orientation} más para que cada subagente se oriente.',
    en: 'Each part has exactly one subagent. That is {cost} searches: {need} for each part and {orientation} more for each subagent to get its bearings.',
  },
  sentGap: {
    es: 'El informe volvió sin {parts}. Esa parte no estaba en ningún encargo.',
    en: 'The report came back without {parts}. It was in nobody’s brief.',
  },
  sentGaps: {
    es: 'El informe volvió con {n} partes vacías, que no estaban en ningún encargo.',
    en: 'The report came back with {n} empty parts, which were in nobody’s brief.',
  },
  sentRepeat: {
    es: 'En {part}, {owners} trajeron las mismas fuentes: {n} búsquedas repetidas.',
    en: 'In {part}, {owners} brought back the same sources: {n} repeated searches.',
  },
  sentSkim: {
    es: '{agent} tenía {n} partes, así que hizo solo {each} de las {need} búsquedas que necesita cada una.',
    en: '{agent} had {n} parts, so it made only {each} of the {need} searches each one needs.',
  },
  sentWell: {
    es: 'Todas las partes tienen algo y nadie repitió una búsqueda. {weak} quedaron a medias: la primera búsqueda encontró poco.',
    en: 'Every part has something and nobody repeated a search. {weak} are half done, because the first search found little.',
  },

  // Readings: the second round.
  readGaps: {
    es: 'La primera vuelta costó {cost} búsquedas y completó {n} de {total} partes.',
    en: 'The first round cost {cost} searches and completed {n} of {total} parts.',
  },
  wouldWaste: {
    es: '{part} ya está completa. Buscarla otra vez cuesta {n} búsquedas y no agrega nada.',
    en: '{part} is already complete. Searching it again costs {n} searches and adds nothing.',
  },
  stillHalf: {
    es: 'Nadie vuelve todavía por {parts}.',
    en: 'Nobody is going back for {parts} yet.',
  },
  readyAgain: {
    es: 'El encargo dice qué falta en cada parte, y ya puede salir.',
    en: 'The brief says what each part is missing, and it is ready to go out.',
  },
  sentHalf: {
    es: 'El informe todavía tiene a medias {parts}.',
    en: 'The report still has {parts} half done.',
  },
  sentWaste: {
    es: 'La vuelta repitió {parts}: {n} búsquedas que no agregaron nada.',
    en: 'The round repeated {parts}: {n} searches that added nothing.',
  },
  sentAgain: {
    es: 'La segunda vuelta fue solo a lo que faltaba y costó {cost} búsquedas. Repetir todo el reparto habría costado {all}.',
    en: 'The second round went only to what was missing and cost {cost} searches. Repeating the whole split would have cost {all}.',
  },

  // Readings: the short question.
  readQuestion: {
    es: 'La respuesta está en una sola parte del mapa: {part}.',
    en: 'The answer is in a single part of the map: {part}.',
  },
  readOne: {
    es: '{answer} Bastaron un subagente y {cost} búsquedas, porque el coordinador miró la pregunta antes de elegir a quién llamar.',
    en: '{answer} One subagent and {cost} searches were enough, because the coordinator looked at the question before choosing whom to call.',
  },
  readTwo: {
    es: '{answer} Los dos subagentes leyeron lo mismo, así que costó {cost} búsquedas en vez de {one}.',
    en: '{answer} Both subagents read the same sources, so it cost {cost} searches instead of {one}.',
  },
  readAll: {
    es: '{answer} Pero el equipo entero salió a buscar las {total} partes: {cost} búsquedas, cuando bastaban {one}.',
    en: '{answer} But the whole team went out to search all {total} parts: {cost} searches, when {one} were enough.',
  },

  goal: {
    es: 'Resuelva las cuatro etapas. Resueltas: {n}.',
    en: 'Solve all four stages. Solved: {n}.',
  },
  simulated: {
    es: 'El tema, las fuentes y los números son inventados. Aquí una parte necesita {need} búsquedas, y cada subagente gasta {orientation} más en orientarse porque empieza sin ver la conversación. Un equipo real gasta tokens, y sus búsquedas varían de una vez a otra.',
    en: 'The topic, the sources and the numbers are invented. Here a part needs {need} searches, and each subagent spends {orientation} more getting its bearings, because it starts without seeing the conversation. A real team spends tokens, and its searches vary from one run to the next.',
  },
} satisfies Record<string, Localized>

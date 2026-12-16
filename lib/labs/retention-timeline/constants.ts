import type { Localized } from '@/lib/i18n/types'
import type {
  CellState,
  Frame,
  FrameName,
  Glyph,
  SpotState,
} from '@/lib/labs/retention-timeline/types'

export const NEVER = 'never'

export const DAYS_IN_A_YEAR = 365

/** In seconds, as Motion takes it. */
export const SLIDE = { duration: 0.25, ease: 'easeOut' } as const

export const DRAW = { duration: 0.45, ease: 'easeOut' } as const

/**
 * Both drawings leave 0.75rem on each side of their axis at their usual size,
 * which is what the sliders under them leave: each thumb is below its date.
 * `retention-timeline-track.tsx` repeats these shares to keep it so.
 */
export const INSETS = { narrow: 0.04, wide: 0.025 } as const

export const FRAMES: Record<FrameName, Frame> = {
  narrow: {
    width: 310,
    fontSize: 13,
    inset: 310 * INSETS.narrow,
    top: 2,
    lane: { height: 20, bar: 14, puck: 4.5, badge: 8 },
    band: { height: 50, gap: 3, glyphY: 19, wordY: 43 },
    axis: { tick: 5, numberY: 19, unitY: 34, height: 38 },
  },
  wide: {
    width: 420,
    fontSize: 13.5,
    inset: 420 * INSETS.wide,
    top: 2,
    lane: { height: 22, bar: 15, puck: 5, badge: 9 },
    band: { height: 54, gap: 4, glyphY: 20, wordY: 46 },
    axis: { tick: 5, numberY: 20, unitY: 35, height: 39 },
  },
}

/** The width of a letter, as a share of the font size. */
export const LETTER = 0.48

/**
 * The map is a sketch: one area with a border, and the rest of the world around
 * it. Named places take the first spots. The dots with no name are other
 * Regions, so a route has where to go. Lines from the first place to the west
 * cross the area between the names.
 */
export const MAP = {
  width: 310,
  height: 198,
  area: { x: 114, y: 12, width: 150, height: 178 },
  title: { x: 189, y: 37 },
  world: { x: 10, y: 24, letters: 11 },
  badge: { x: 189, y: 12 },
  fontSize: 13,
  lineHeight: 14,
  letters: 15,
  /** From a Region to its name: below its dot, or below the stored document. */
  nameY: { dot: 20, stored: 28 },
  inside: [
    { x: 220, y: 114 },
    { x: 153, y: 57 },
    { x: 153, y: 142 },
  ],
  outside: [
    { x: 56, y: 146 },
    { x: 56, y: 66 },
    { x: 56, y: 106 },
  ],
  others: {
    inside: [
      { x: 242, y: 66 },
      { x: 136, y: 164 },
    ],
    outside: [
      { x: 28, y: 102 },
      { x: 82, y: 124 },
      { x: 288, y: 28 },
      { x: 294, y: 98 },
      { x: 288, y: 154 },
    ],
  },
} as const

/** The classes of a Region on the map. */
export const SPOTS: Record<SpotState, string> = {
  idle: 'fill-card stroke-foreground/50',
  used: 'fill-signal stroke-signal',
  breaks: 'fill-destructive stroke-destructive',
}

/** The same for the one that keeps the data, which stands out from its lines. */
export const STORED: Record<SpotState, string> = {
  idle: 'fill-foreground stroke-card',
  used: 'fill-signal stroke-card',
  breaks: 'fill-destructive stroke-card',
}

/** One item of a kind of data, drawn around its center. */
export const GLYPHS: Record<Glyph, { outline: string; lines: string }> = {
  sheet: {
    outline: 'M-7 -10H3L7 -6V10H-7Z',
    lines: 'M-3.5 -2.5H3.5M-3.5 1.5H3.5M-3.5 5.5H1',
  },
  bubble: {
    outline:
      'M-7 -9H7A3 3 0 0 1 10 -6V2A3 3 0 0 1 7 5H-1L-6 9.5V5H-7A3 3 0 0 1 -10 2V-6A3 3 0 0 1 -7 -9Z',
    lines: 'M-5.5 -4.5H5.5M-5.5 -0.5H2',
  },
}

export const STATE_WORDS: Record<CellState, Localized> = {
  'at-hand': { es: 'a mano', en: 'at hand' },
  archived: { es: 'archivo', en: 'archive' },
  gone: { es: 'borrado', en: 'deleted' },
}

/** The key of the bands, in the order of time. Each box fits its drawing. */
export const BAND_KEY = [
  { state: 'at-hand', viewBox: '-8 -11 16 22' },
  { state: 'archived', viewBox: '-11 -11 22 22' },
  { state: 'gone', viewBox: '-8 -11 16 22' },
] as const satisfies readonly { state: CellState; viewBox: string }[]

export const RETENTION_TIMELINE_TEXT = {
  title: { es: 'Guardar, archivar y borrar', en: 'Keep, archive and delete' },
  task: {
    es: 'Mueva las fechas y elija el lugar hasta cumplir todas las reglas.',
    en: 'Move the dates and choose the place until every rule is met.',
  },
  legend: {
    es: 'Cada barra con número es una regla. El círculo sin número es la fecha que usted puso, y tiene que caer dentro de la barra.',
    en: 'Each numbered bar is a rule. The circle without a number is the date you set, and it has to fall inside the bar.',
  },
  scale: { es: '(sin escala)', en: '(not to scale)' },
  today: { es: 'hoy', en: 'now' },
  never: { es: 'nunca', en: 'never' },
  nothingKept: {
    es: 'Registro apagado: no se guarda nada',
    en: 'Logging is off: nothing is kept',
  },

  archiveAfter: { es: 'Archivar después de', en: 'Archive after' },
  deleteAfter: { es: 'Borrar después de', en: 'Delete after' },
  where: { es: 'Lugar y ruta', en: 'Place and route' },
  places: {
    es: 'Dónde se guardan los datos',
    en: 'Where the data is stored',
  },
  routes: { es: 'Dónde trabaja el modelo', en: 'Where the model works' },
  world: { es: 'Resto del mundo', en: 'Rest of the world' },
  keyStored: {
    es: 'Los datos se guardan aquí',
    en: 'The data is stored here',
  },
  keyWorks: {
    es: 'El modelo puede trabajar aquí',
    en: 'The model may work here',
  },

  rule: { es: 'Regla {number}', en: 'Rule {number}' },
  met: { es: 'Se cumple', en: 'Met' },
  missing: { es: 'Falta', en: 'Not met' },

  goal: { es: 'Cumpla las {total} reglas.', en: 'Meet the {total} rules.' },
  goalCount: {
    es: 'Reglas que se cumplen: {count} de {total}.',
    en: 'Rules met: {count} of {total}.',
  },

  readStart: {
    es: 'Reglas que se cumplen: {count} de {total}. Nadie decidió nada todavía: ningún dato tiene fecha de borrado, y el registro de conversaciones viene apagado.',
    en: 'Rules met: {count} of {total}. Nobody has decided anything yet: no data has a deletion date, and conversation logging is off by default.',
  },
  readPushed: {
    es: 'La fecha de archivo va antes que la de borrado, así que «{other}» pasó a {date}.',
    en: 'The archive date comes before the deletion date, so “{other}” moved to {date}.',
  },
  readBack: {
    es: '«{other}» volvió a {date}, donde estaba.',
    en: '“{other}” went back to {date}, where it was.',
  },
  readBackPartly: {
    es: 'La fecha de archivo va antes que la de borrado, así que «{other}» solo volvió hasta {date}.',
    en: 'The archive date comes before the deletion date, so “{other}” only went back as far as {date}.',
  },
  readRouteMoved: {
    es: '«{route}» no se ofrece en {place}, así que la ruta pasó a «{next}».',
    en: '“{route}” is not offered in {place}, so the route moved to “{next}”.',
  },
  readGained: {
    es: 'Ahora se cumple la regla {numbers}: «{text}». {why}',
    en: 'Rule {numbers} is now met: “{text}”. {why}',
  },
  readGainedAlso: {
    es: 'Ahora se cumple la regla {numbers}.',
    en: 'Rule {numbers} is now met.',
  },
  readGainedMany: {
    es: 'Ahora se cumplen las reglas {numbers}.',
    en: 'Rules {numbers} are now met.',
  },
  readLost: {
    es: 'Dejó de cumplirse la regla {numbers}: «{text}». {why}',
    en: 'Rule {numbers} is no longer met: “{text}”. {why}',
  },
  readLostMany: {
    es: 'Dejaron de cumplirse las reglas {numbers}.',
    en: 'Rules {numbers} are no longer met.',
  },
  readMissing: {
    es: 'Todavía falta la regla {numbers}: «{text}». {why}',
    en: 'Rule {numbers} is still not met: “{text}”. {why}',
  },
  readMissingAlso: {
    es: 'Todavía falta la regla {numbers}. {why}',
    en: 'Rule {numbers} is still not met. {why}',
  },
  readMissingMany: {
    es: 'Todavía faltan las reglas {numbers}.',
    en: 'Rules {numbers} are still not met.',
  },
  readStill: {
    es: 'La regla {numbers} se sigue cumpliendo.',
    en: 'Rule {numbers} is still met.',
  },
  readStillMany: {
    es: 'Las reglas {numbers} se siguen cumpliendo.',
    en: 'Rules {numbers} are still met.',
  },
  whyEarly: {
    es: 'Con {date} es demasiado pronto: el mínimo de esta regla es de {limit}.',
    en: '{date} is too early: this rule’s minimum is {limit}.',
  },
  whyLate: {
    es: 'Con {date} es demasiado tarde: el máximo de esta regla es de {limit}.',
    en: '{date} is too late: this rule’s maximum is {limit}.',
  },
  whyNever: {
    es: '«Nunca» incumple cualquier plazo máximo, y el de esta regla es de {limit}.',
    en: '“Never” breaks any maximum, and this rule’s is {limit}.',
  },
  whyOutside: {
    es: 'Los datos se guardan en {place}, fuera del área de esta regla.',
    en: 'The data is stored in {place}, outside this rule’s area.',
  },
  readArchive: {
    es: 'Después de {date}, estos datos van al archivo.',
    en: 'After {date}, this data goes to the archive.',
  },
  readNoArchive: {
    es: 'Estos datos nunca van al archivo.',
    en: 'This data never goes to the archive.',
  },
  readDelete: {
    es: 'Después de {date}, estos datos dejan de existir.',
    en: 'After {date}, this data no longer exists.',
  },
  readNoDelete: {
    es: 'Sin fecha de borrado, estos datos se quedan para siempre.',
    en: 'With no deletion date, this data stays forever.',
  },
  readRecordOn: {
    es: 'Con «{record}» encendido ya hay algo que guardar, y también algo que borrar.',
    en: 'With “{record}” on, there is something to keep, and something to delete too.',
  },
  readRecordOff: {
    es: 'Con «{record}» apagado no hay nada que guardar ni que borrar.',
    en: 'With “{record}” off, there is nothing to keep or delete.',
  },
  readAnyDate: {
    es: 'Así, ninguna fecha cumple la regla {numbers}.',
    en: 'So no date meets rule {numbers}.',
  },
  readStored: {
    es: 'Los datos se guardan en {place}.',
    en: 'The data is stored in {place}.',
  },
  readWorld: {
    es: 'El modelo puede trabajar en cualquier parte del mundo donde esté disponible, también fuera del área donde se guardan los datos.',
    en: 'The model may work anywhere in the world where it is available, including outside the area where the data is stored.',
  },
  readArea: {
    es: 'El modelo puede trabajar en varias Regiones, todas de la misma área.',
    en: 'The model may work in several Regions, all in the same area.',
  },
  readSame: {
    es: 'El modelo trabaja en la misma Región donde se guardan los datos.',
    en: 'The model works in the same Region where the data is stored.',
  },
  readDone: {
    es: 'Las {total} reglas se cumplen a la vez. {tracks} Lugar: {place}. Ruta: {route}.',
    en: 'All {total} rules are met at the same time. {tracks} Place: {place}. Route: {route}.',
  },
  dateArchive: { es: 'archivo después de {date}', en: 'archive after {date}' },
  dateDelete: { es: 'borrado después de {date}', en: 'delete after {date}' },
  dateNoDelete: { es: 'sin fecha de borrado', en: 'no deletion date' },

  drawnAtHand: { es: 'a mano hasta {date}', en: 'at hand until {date}' },
  drawnAtHandForever: {
    es: 'a mano para siempre',
    en: 'at hand forever',
  },
  drawnArchive: {
    es: 'en el archivo hasta {date}',
    en: 'in the archive until {date}',
  },
  drawnArchiveForever: {
    es: 'en el archivo para siempre',
    en: 'in the archive forever',
  },
  drawnGone: { es: 'después, borrado', en: 'then deleted' },
  drawnNothing: {
    es: 'no se guarda nada, porque el registro está apagado',
    en: 'nothing is kept, because logging is off',
  },
  drawnArchiveRule: {
    es: 'La regla {number} pide archivar {range}: {state}.',
    en: 'Rule {number} says to archive {range}: {state}.',
  },
  drawnDeleteRule: {
    es: 'La regla {number} pide borrar {range}: {state}.',
    en: 'Rule {number} says to delete {range}: {state}.',
  },
  rangeFrom: { es: 'a partir de {min}', en: 'from {min} on' },
  rangeUpTo: { es: 'en un plazo máximo de {max}', en: 'within {max}' },
  rangeBetween: { es: 'entre {min} y {max}', en: 'between {min} and {max}' },
  drawnStored: {
    es: 'Los datos se guardan en {place}, {side}.',
    en: 'The data is stored in {place}, {side}.',
  },
  drawnWorld: {
    es: 'Las líneas llegan a Regiones de todo el mundo, dentro y fuera del área «{area}».',
    en: 'Lines reach Regions all over the world, inside and outside the “{area}” area.',
  },
  drawnArea: {
    es: 'Las líneas llegan a otras Regiones del área «{area}».',
    en: 'Lines reach other Regions in the “{area}” area.',
  },
  drawnSame: {
    es: 'El modelo trabaja ahí mismo.',
    en: 'The model works right there.',
  },
  inside: {
    es: 'dentro del área «{area}»',
    en: 'inside the “{area}” area',
  },
  outside: {
    es: 'fuera del área «{area}»',
    en: 'outside the “{area}” area',
  },

  simulated: {
    es: 'Las reglas son de una empresa inventada. Las leyes de cada país fijan otros plazos, y conviene consultarlas con alguien que las conozca. El mapa es un esquema, y sus puntos sin nombre son otras Regiones.',
    en: 'The rules belong to an invented company. The law in each country sets other periods, and it is wise to ask somebody who knows it. The map is a sketch, and its dots with no name are other Regions.',
  },
} satisfies Record<string, Localized>

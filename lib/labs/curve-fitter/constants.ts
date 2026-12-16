import type { Localized } from '@/lib/i18n/types'
import type { Frame } from '@/lib/labs/curve-fitter/types'

/** The slider goes from a straight line to a curve with up to eight bends. */
export const MAX_COMPLEXITY = 9

export const COMPLEXITIES = Array.from(
  { length: MAX_COMPLEXITY },
  (_, index) => index + 1,
)

/** In seconds, as Motion takes it. */
export const BEND_TRANSITION = { duration: 0.3, ease: 'easeInOut' } as const

/** Slower, so a reader sees each new point leave the curve. */
export const ARRIVE_TRANSITION = { duration: 0.6, ease: 'easeOut' } as const

/** Pieces of the curve. With this many, each is about 2 units wide. */
export const CURVE_PIECES = 160

export const DOT_RADIUS = 4.75

/** Where the curve was before, in the error chart. */
export const PAST_RADIUS = 3.5

/** The band behind the current complexity in the error chart. */
export const COLUMN_WIDTH = 21

/** From the top of the box to where the highest error goes. */
export const ERROR_HEADROOM = 8

/**
 * A 375px page leaves about 310px, so in the narrow drawings a unit is a
 * pixel, and their text is still 12px at 320. The wide ones go side by side
 * from 624px and share 640 units.
 */
export const PLOT_FRAMES = {
  narrow: {
    width: 310,
    height: 230,
    fontSize: 14.5,
    box: { left: 33, top: 24, width: 276, height: 162 },
  },
  wide: {
    width: 376,
    height: 324,
    fontSize: 13,
    box: { left: 31, top: 24, width: 344, height: 258 },
  },
} satisfies Record<string, Frame>

/**
 * The slider under the chart is its axis. The first and the last column stand
 * where the thumb stops, 12px from each side.
 */
export const ERROR_FRAMES = {
  narrow: {
    width: 310,
    height: 124,
    fontSize: 14.5,
    box: { left: 12, top: 0, width: 286, height: 102 },
  },
  wide: {
    width: 264,
    height: 150,
    fontSize: 13,
    box: { left: 11.5, top: 0, width: 241, height: 128 },
  },
} satisfies Record<string, Frame>

export const CURVE_FITTER_TEXT = {
  title: {
    es: '¿Cuánto debe doblarse la curva?',
    en: 'How much should the curve bend?',
  },
  task: {
    es: 'Cambie la complejidad, muestre los {things} que la curva no vio y busque dónde se equivoca menos con ellos.',
    en: 'Change the complexity, show the {things} the curve has not seen, and look for the lowest error on them.',
  },
  complexity: { es: 'Complejidad', en: 'Complexity' },
  straight: { es: '{n}: línea recta', en: '{n}: straight line' },
  oneBend: { es: '{n}: hasta 1 vuelta', en: '{n}: up to 1 bend' },
  bends: { es: '{n}: hasta {bends} vueltas', en: '{n}: up to {bends} bends' },
  reveal: {
    es: 'Mostrar los {things} que no vio',
    en: 'Show the {things} it has not seen',
  },
  error: { es: 'Error promedio, en {unit}', en: 'Average error, in {unit}' },
  errorHelp: {
    es: 'Es el largo promedio de las líneas verticales.',
    en: 'It is the average length of the vertical lines.',
  },
  known: { es: '{things} conocidos', en: 'known {things}' },
  fresh: { es: '{things} nuevos', en: 'new {things}' },
  hidden: { es: 'sin mostrar', en: 'not shown yet' },
  readHidden: {
    es: 'En promedio, la curva se equivoca en {known} {unit} con los {things} que ya vio. Falta saber qué hace con los otros.',
    en: 'On average, the curve misses the {things} it has seen by {known} {unit}. You still don’t know how it does on the others.',
  },
  readBoth: {
    es: 'En promedio, la curva se equivoca en {known} {unit} con los {things} que vio y en {fresh} con los nuevos.',
    en: 'On average, the curve misses the {things} it saw by {known} {unit} and the new ones by {fresh}.',
  },
  tooSimple: {
    es: 'No alcanza a seguir la forma de los datos.',
    en: 'It cannot follow the shape of the data.',
  },
  best: {
    es: 'Compare con las complejidades de al lado.',
    en: 'Compare it with the complexities on either side.',
  },
  /** For a reader who met the challenge without going to the end. */
  tryLast: {
    es: 'Suba ahora la complejidad a {last} y mire por dónde pasa la curva.',
    en: 'Now raise the complexity to {last} and watch where the curve goes.',
  },
  followsNoise: {
    es: 'Empezó a seguir detalles que no se repiten.',
    en: 'It has started to follow details that do not repeat.',
  },
  memorized: {
    es: 'Con esos falla más que una línea recta, porque aprendió los otros de memoria.',
    en: 'On those it does worse than a straight line, because it learned the others by heart.',
  },
  wrongTried: {
    es: 'Otra complejidad que ya probó se equivoca en menos de {fresh} {unit} con los {things} nuevos. En el gráfico del error, busque el círculo vacío más bajo.',
    en: 'Another complexity you tried misses the new {things} by less than {fresh} {unit}. On the error chart, look for the lowest empty circle.',
  },
  wrongUntried: {
    es: 'Hay otra complejidad que se equivoca en menos de {fresh} {unit} con los {things} nuevos. Todavía no la ha probado.',
    en: 'Another complexity misses the new {things} by less than {fresh} {unit}. You have not tried it yet.',
  },
  goal: {
    es: 'Encuentre la complejidad con menos error en los {things} que la curva no vio.',
    en: 'Find the complexity with the lowest error on the {things} the curve did not see.',
  },
  goalFirst: {
    es: 'Primero muestre esos {things}.',
    en: 'Show those {things} first.',
  },
  goalHint: {
    es: 'Pruebe varias y responda cuando la encuentre.',
    en: 'Try several and answer when you find it.',
  },
  /** On a phone the reading can be out of sight when the reader answers. */
  goalMissed: {
    es: 'No es la {n}. Vea por qué más abajo.',
    en: 'It is not {n}. See why below.',
  },
  goalWhy: {
    es: 'Con complejidad {n}, la curva se equivoca en {fresh} {unit} con los {things} nuevos, menos que con cualquier otra. El gráfico del error ya muestra las {count}. Con menos complejidad, la curva no sigue la forma de los datos. Con más, sigue detalles que no se repiten.',
    en: 'At complexity {n}, the curve misses the new {things} by {fresh} {unit}, less than at any other. The error chart now shows all {count}. With less complexity, the curve cannot follow the shape of the data. With more, it follows details that do not repeat.',
  },
  simulated: {
    es: 'Los datos son inventados. Aquí la complejidad solo decide cuánto puede doblarse la curva. Un modelo real suele recibir muchos más datos de entrada por cada caso, y entonces no se puede dibujar así. Si una línea vertical termina en flecha, la curva está fuera del gráfico y el error cuenta el largo completo.',
    en: 'The data is invented. Here complexity only decides how much the curve can bend. A real model usually takes many more inputs for each case, and then it can’t be drawn like this. If a vertical line ends in an arrow, the curve is outside the chart and the error counts the full length.',
  },
  plot: {
    es: 'Gráfico con {known} {things} conocidos. Eje horizontal: {x}. Eje vertical: {y}.',
    en: 'Chart with {known} known {things}. Horizontal axis: {x}. Vertical axis: {y}.',
  },
  plotBoth: {
    es: 'Gráfico con {known} {things} conocidos y {fresh} nuevos. Eje horizontal: {x}. Eje vertical: {y}.',
    en: 'Chart with {known} known {things} and {fresh} new ones. Horizontal axis: {x}. Vertical axis: {y}.',
  },
  plotCurve: {
    es: 'Curva de complejidad {display}. Veces que cambia entre subir y bajar: {turns}.',
    en: 'Curve of complexity {display}. Times it switches between rising and falling: {turns}.',
  },
  plotLeaves: {
    es: 'Un tramo se sale del gráfico.',
    en: 'Part of it leaves the chart.',
  },
  errors: {
    es: 'Error promedio de cada complejidad probada, en {unit}.',
    en: 'Average error of each complexity tried, in {unit}.',
  },
  errorKnown: {
    es: 'Complejidad {n}: {known} con los conocidos.',
    en: 'Complexity {n}: {known} on the known ones.',
  },
  errorBoth: {
    es: 'Complejidad {n}: {known} con los conocidos y {fresh} con los nuevos.',
    en: 'Complexity {n}: {known} on the known ones and {fresh} on the new ones.',
  },
} satisfies Record<string, Localized>

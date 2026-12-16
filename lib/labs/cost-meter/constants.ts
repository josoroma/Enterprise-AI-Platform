import type { Localized } from '@/lib/i18n/types'

/**
 * The chart, for a phone and for a wide lab. Under the plot, a strip says which
 * plan is the cheapest at each volume, and below it goes the volume itself.
 */
export const FRAMES = {
  narrow: {
    width: 310,
    height: 241,
    plot: { left: 59, right: 278, top: 36, bottom: 172 },
    /** Where the letters go: above the plot, and to its right. */
    badge: { radius: 9.5, top: 18, right: 298, gap: 21 },
    strip: { gap: 4, height: 18 },
    /** Nothing of the axis goes nearer than `clear` to the reader's volume. */
    volume: { y: 212, width: 64, height: 21, clear: 60 },
    cost: { width: 57, height: 20 },
    xTitleY: 238,
    /**
     * Room for one character: with the largest text this frame shows, which is
     * the one for the narrowest phones, and with the text of the others.
     */
    character: 6.9,
    characterFrom19: 5.9,
  },
  wide: {
    width: 480,
    height: 331,
    plot: { left: 54, right: 444, top: 40, bottom: 252 },
    badge: { radius: 11, top: 20, right: 466, gap: 24 },
    strip: { gap: 5, height: 20 },
    volume: { y: 298, width: 72, height: 23, clear: 64 },
    cost: { width: 52, height: 22 },
    xTitleY: 327,
    character: 7.4,
    characterFrom19: 7.4,
  },
} as const

/** One request, with the words of each part under it. */
export const REQUEST_FRAMES = {
  narrow: {
    width: 310,
    height: 120,
    block: 44,
    leader: 17,
    labels: [0, 112, 214],
    labelWidth: 84,
    space: 1.5,
  },
  wide: {
    width: 440,
    height: 122,
    block: 50,
    leader: 18,
    labels: [0, 156, 306],
    labelWidth: 110,
    space: 2,
  },
} as const

/** How each plan's line is drawn, so nobody needs a color to tell them apart. */
export const WAYS = [
  { letter: 'A', dash: '' },
  { letter: 'B', dash: '8 4' },
  { letter: 'C', dash: '1.5 4' },
  { letter: 'D', dash: '9 3.5 1.5 3.5' },
] as const

/** Round tops for an axis. A quarter of each one is round as well. */
export const ROUND_TOPS = [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10] as const
export const ROUND_STEPS = [1, 2, 2.5, 3, 4, 5, 10] as const

/** How far one step of the length sliders goes. */
export const TOKEN_STEP = 50

/** A slider turns the lines. A job or the cache moves them farther. */
export const TURN_SECONDS = 0.2
export const LOAD_SECONDS = 0.45

export const SWAP_TRANSITION = { duration: 0.2, ease: 'easeOut' } as const

export const COST_METER_TEXT = {
  title: { es: '¿Qué mueve la cuenta?', en: 'What moves the bill?' },
  task: {
    es: 'Cambie las solicitudes al mes y mire qué opción gana: la más barata de las que sirven para el trabajo.',
    en: 'Change the requests a month and see which option wins: the cheapest one that suits the job.',
  },
  job: { es: 'Trabajo', en: 'Job' },
  waits: {
    es: 'Alguien espera cada respuesta.',
    en: 'Somebody waits for each answer.',
  },
  canWait: {
    es: 'Nadie espera las respuestas: pueden llegar más tarde.',
    en: 'Nobody waits for the answers: they can come later.',
  },

  request: { es: 'Una solicitud', en: 'One request' },
  repeated: { es: 'Parte repetida', en: 'Repeated part' },
  fresh: { es: 'Texto nuevo', en: 'New text' },
  answer: { es: 'Respuesta', en: 'Answer' },
  tokens: { es: '{n} tokens', en: '{n} tokens' },
  scale: {
    es: 'El ancho de un bloque son sus tokens y el alto, el precio de cada uno. El área es lo que cuesta esa parte.',
    en: 'A block’s width is its tokens, and its height is the price of each one. The area is what that part costs.',
  },
  requestPicture: {
    es: 'Una solicitud cuesta {total}. {parts}.',
    en: 'One request costs {total}. {parts}.',
  },
  part: { es: '{name}: {tokens}, {money}', en: '{name}: {tokens}, {money}' },
  cache: {
    es: 'Guardar en caché la parte repetida',
    en: 'Cache the repeated part',
  },

  volume: { es: 'Solicitudes al mes', en: 'Requests a month' },
  fewer: { es: 'Menos solicitudes', en: 'Fewer requests' },
  more: { es: 'Más solicitudes', en: 'More requests' },
  months: { es: 'Meses', en: 'Months' },
  line: { es: 'Línea del volumen', en: 'Volume line' },

  costAMonth: {
    es: 'Costo al mes, en dólares',
    en: 'Cost a month, in dollars',
  },
  costInMonths: {
    es: 'Costo en {months}, en dólares',
    en: 'Cost over {months}, in dollars',
  },
  hint: {
    es: 'La línea gruesa sigue a la opción que gana. Arrastre la línea vertical o toque el gráfico.',
    en: 'The thick line follows the option that wins. Drag the vertical line or tap the chart.',
  },
  picture: {
    es: 'Gráfico con una línea de costo por cada opción, según las solicitudes al mes. La línea vertical está en {n}. Ahí, de la más barata a la más cara: {order}. {reigns}.',
    en: 'Chart with one cost line for each option, by requests a month. The vertical line is at {n}. There, from the cheapest to the most expensive: {order}. {reigns}.',
  },
  pictureLate: {
    es: 'Fuera de la comparación, porque responde más tarde: {order}.',
    en: 'Out of the comparison, because it answers later: {order}.',
  },
  onlyReign: {
    es: 'Gana siempre «{plan}»',
    en: '“{plan}” always wins',
  },
  firstReign: {
    es: 'Gana «{plan}» hasta {n} solicitudes',
    en: '“{plan}” wins up to {n} requests',
  },
  nextReign: { es: '«{plan}» hasta {n}', en: '“{plan}” up to {n}' },
  lastReign: { es: 'y «{plan}» con más', en: 'and “{plan}” with more' },
  /** A crossing between two places of the slider. */
  about: { es: 'cerca de {n}', en: 'about {n}' },

  /** Beside the strip under the chart, which says who wins at each volume. */
  wins: { es: 'Gana', en: 'Wins' },

  order: { es: 'Con {n} solicitudes al mes', en: 'With {n} requests a month' },
  cheapest: { es: 'Gana', en: 'Wins' },
  tie: { es: 'Empate', en: 'Tie' },
  late: {
    es: 'Responde más tarde, y aquí alguien espera.',
    en: 'It answers later, and somebody is waiting.',
  },
  /** Beside a plan that answers later, while the cache lowers the others. */
  noCache: { es: 'No usa la caché.', en: 'It uses no cache.' },
  notes: { es: 'Qué es cada opción', en: 'What each option is' },

  readCheapest: {
    es: 'Con {n} solicitudes al mes gana «{plan}»: {cost}.',
    en: 'With {n} requests a month, “{plan}” wins: {cost}.',
  },
  readMonths: {
    es: 'En {months}, con {n} solicitudes al mes, gana «{plan}»: {cost}.',
    en: 'Over {months}, with {n} requests a month, “{plan}” wins: {cost}.',
  },
  readNext: {
    es: 'Le sigue «{plan}», con {cost}.',
    en: 'Next is “{plan}”, at {cost}.',
  },
  /** True of any months, so it holds whichever way the slider went. */
  readSpread: {
    es: 'Mientras más meses, más a la izquierda se dobla la línea gruesa, porque el costo de la preparación se reparte entre más solicitudes.',
    en: 'The more months, the farther left the thick line bends, because the cost of preparation is spread over more requests.',
  },
  readTie: {
    es: 'Aquí {plans} cuestan lo mismo: {cost}. De este punto en adelante gana «{plan}».',
    en: 'Here {plans} cost the same: {cost}. From this point on, “{plan}” wins.',
  },
  /** The winner of a tie can lose again farther on. */
  readTieUntil: {
    es: 'Aquí {plans} cuestan lo mismo: {cost}. De este punto hasta {to} gana «{plan}».',
    en: 'Here {plans} cost the same: {cost}. From this point up to {to}, “{plan}” wins.',
  },
  readLate: {
    es: '«{plan}» cuesta menos, pero responde más tarde y aquí alguien está esperando.',
    en: '“{plan}” costs less, but it answers later and somebody is waiting here.',
  },
  readLength: {
    es: 'Cada solicitud cuesta ahora {request}.',
    en: 'Each request now costs {request}.',
  },
  readCached: {
    es: 'Con la caché, cada solicitud pasó de {from} a {to}. La parte repetida casi no se paga.',
    en: 'With the cache, each request went from {from} to {to}. The repeated part costs almost nothing.',
  },
  readCrossingMoved: {
    es: 'El cruce quedó más a la derecha.',
    en: 'The crossing moved to the right.',
  },
  readCrossingPassed: {
    es: 'El cruce se movió a la derecha y ahora aquí gana «{plan}»: {cost}.',
    en: 'The crossing moved to the right, and now “{plan}” wins here: {cost}.',
  },
  readCrossingGone: {
    es: 'El cruce quedó fuera del gráfico.',
    en: 'The crossing is now outside the chart.',
  },
  readNothingCached: {
    es: 'Este trabajo no repite nada, así que la caché no cambia lo que cuesta: {from} por solicitud.',
    en: 'This job repeats nothing, so the cache does not change what it costs: {from} a request.',
  },
  readUncached: {
    es: 'Sin la caché, la parte repetida se paga completa y cada solicitud cuesta {from}.',
    en: 'Without the cache, the repeated part is paid in full and each request costs {from}.',
  },
  readCrossingBack: {
    es: 'El cruce volvió a la izquierda.',
    en: 'The crossing moved back to the left.',
  },
  readCrossingBackPast: {
    es: 'El cruce volvió a la izquierda y ahora aquí gana «{plan}»: {cost}.',
    en: 'The crossing moved back to the left, and now “{plan}” wins here: {cost}.',
  },
  readTooEarly: {
    es: 'Con {n} solicitudes gana «{plan}». Busque dónde la línea gruesa pasa a «{goal}».',
    en: 'With {n} requests, “{plan}” wins. Look for where the thick line switches to “{goal}”.',
  },
  readTooLate: {
    es: 'Con {n} solicitudes, «{goal}» ya gana, pero empieza a ganar con menos.',
    en: 'With {n} requests, “{goal}” already wins, but it starts winning with fewer.',
  },
  readNever: {
    es: 'Con los controles como están, «{goal}» no gana en ningún punto del gráfico.',
    en: 'With the controls as they are, “{goal}” never wins on this chart.',
  },

  goal: {
    es: '¿Desde cuántas solicitudes al mes conviene «{goal}»?',
    en: 'From how many requests a month does “{goal}” pay off?',
  },
  /** It says the value, because on a phone the chart is a screen above. */
  goalHint: {
    es: 'Lleve la línea vertical a ese punto y responda. Ahora está en {n}. Un empate también cuenta.',
    en: 'Move the vertical line to that point and answer. It is now at {n}. A tie counts too.',
  },
  goalElsewhere: {
    es: 'Con los controles como están ahora, «{goal}» conviene desde {n} solicitudes al mes.',
    en: 'With the controls as they are now, “{goal}” pays off from {n} requests a month.',
  },
  goalNowhere: {
    es: 'Con los controles como están ahora, «{goal}» no conviene en ningún punto del gráfico.',
    en: 'With the controls as they are now, “{goal}” does not pay off anywhere on this chart.',
  },

  simulated: {
    es: 'Los precios son inventados, en números redondos. Los reales cambian según el modelo, la Región y la fecha.',
    en: 'The prices are invented, in round numbers. Real prices vary by model, Region and date.',
  },
  simulatedTokens: {
    es: 'Aquí la capacidad reservada alcanza para cualquier volumen del gráfico, y no se cuenta lo que cuesta escribir en la caché.',
    en: 'Here the reserved capacity is enough for any volume on the chart, and the cost of writing to the cache is not counted.',
  },
  simulatedSetup: {
    es: 'Aquí la preparación de los datos y el entrenamiento se pagan una sola vez, al principio.',
    en: 'Here, preparing the data and training are paid for once, at the start.',
  },
} satisfies Record<string, Localized>

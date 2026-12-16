import type { Localized } from '@/lib/i18n/types'
import type { Frame, FrameName } from '@/lib/labs/drift-monitor/types'

export const WEEKS = 24

export const DAYS = 5

/** Invented demand at each of eight places before the change. */
export const PLACES = [38, 52, 61, 44, 70, 33, 57, 48] as const

/** The places the change reaches, by position. */
export const REACHED: readonly number[] = [1, 2, 4, 6]

export const CHECKS = PLACES.length * DAYS

/** Days differ from the average by about this share. */
export const NOISE = 0.09

export const MEMORY = 2

/** A retraining that lowers the bands by less than this share hardly moves them. */
export const MOVED = 0.05

export const ALERTS = { min: 20, max: 38, start: 20 } as const

export const EVERY = [4, 8, 12] as const

export const MAX_RETRAININGS = 6

/** Below three quarters, a reading calls the week a bad one. */
export const FEW_GOOD = 30

/** Rows in the list of seasons, so it stays short on a phone. */
export const MAX_TOTALS = 5

/** The weeks the name of the gray line is as long as, on a phone. */
export const NAME_WEEKS = 6

/** The gray line gets its name once it is this many forecasts from the other. */
export const APART = 5

/** A whole season plays in under five seconds, so it needs no pause button. */
export const WEEK_SECONDS = 0.16

export const STEP_SECONDS = 0.3

export const BIG_STEP = 5

/**
 * Where each day goes inside its column, from the lowest to the highest. The
 * order never changes, so a moving column sinks as one and does not flicker.
 */
export const DAY_SLOTS = [2, 4, 0, 3, 1] as const

export const FRAMES: Record<FrameName, Frame> = {
  narrow: {
    width: 310,
    height: 306,
    titleY: 16,
    changeY: 38,
    plot: { left: 24, top: 48, bottom: 154, weekWidth: 9.75 },
    grip: { x: 290, radius: 14, wordY: 41 },
    ticks: { every: 6, y: 171 },
    tab: { width: 30, top: 158, textY: 173 },
    box: { top: 179, bottom: 305, radius: 9, titleY: 197 },
    places: { left: 8, right: 302, top: 207, bottom: 297 },
    band: { width: 32 },
    dots: { gap: 6, radius: 2.5 },
  },
  wide: {
    width: 640,
    height: 338,
    titleY: 14,
    changeY: 37,
    plot: { left: 26, top: 46, bottom: 176, weekWidth: 23.5 },
    grip: { x: 617, radius: 15, wordY: 34 },
    ticks: { every: 2, y: 194 },
    tab: { width: 34, top: 180, textY: 196 },
    box: { top: 202, bottom: 337, radius: 9, titleY: 221 },
    places: { left: 14, right: 626, top: 232, bottom: 328 },
    band: { width: 58 },
    dots: { gap: 10.5, radius: 3.25 },
  },
}

export const DRIFT_MONITOR_TEXT = {
  title: { es: '24 semanas en uso', en: '24 weeks in use' },
  task: {
    es: 'Avance semana a semana, mire cuándo empeoran los pronósticos y decida cuándo volver a entrenar.',
    en: 'Move through the weeks, see when the forecasts get worse and decide when to train again.',
  },
  about: {
    es: 'El modelo pronostica {forecast}. El recuadro muestra una semana: ocho lugares durante cinco días, 40 pronósticos en total. Cada punto es la demanda real de un día. Si cae en la franja del modelo, el pronóstico es bueno: falló por un {within} o menos.',
    en: 'The model forecasts {forecast}. The box shows one week: eight places over five days, 40 forecasts in all. Each dot is the real demand on one day. If it falls in the model’s band, the forecast is good: it missed by {within} or less.',
  },
  keyBand: { es: 'Franja del modelo', en: 'The model’s band' },
  keyGood: { es: 'Bueno', en: 'Good' },
  keyBad: { es: 'Malo', en: 'Bad' },
  keyFlag: { es: 'Entrenamiento', en: 'Retraining' },

  chart: { es: 'Pronósticos buenos, de 40', en: 'Good forecasts, out of 40' },
  totalSoFar: { es: 'Total: {total}', en: 'Total: {total}' },
  alert: { es: 'Alerta', en: 'Alert' },
  boxStart: {
    es: 'Al empezar: {good} de 40 buenos',
    en: 'At the start: {good} of 40 good',
  },
  boxWeek: {
    es: 'Semana {week}: {good} de 40 buenos',
    en: 'Week {week}: {good} of 40 good',
  },

  demand: { es: 'Demanda', en: 'Demand' },

  policy: { es: 'Volver a entrenar', en: 'Train again' },
  never: { es: 'Nunca', en: 'Never' },
  every: { es: 'Por calendario', en: 'On a calendar' },
  onAlert: { es: 'Con una alerta', en: 'On an alert' },
  weeksApart: { es: 'Cada cuántas semanas', en: 'Weeks between retrainings' },
  level: { es: 'Avisar con menos de', en: 'Warn below' },
  levelOf: { es: '{level} de 40', en: '{level} of 40' },
  line: { es: 'Línea de la alerta', en: 'Alert line' },
  play: { es: 'Ver las 24 semanas', en: 'Show all 24 weeks' },
  week: { es: 'Semana', en: 'Week' },
  weekOf: { es: '{week} de 24', en: '{week} of 24' },
  previous: { es: 'Semana anterior', en: 'Previous week' },
  next: { es: 'Semana siguiente', en: 'Next week' },

  goal: {
    es: 'Llegue a {goal} pronósticos buenos con seis entrenamientos como máximo.',
    en: 'Reach {goal} good forecasts with six retrainings at most.',
  },
  goalAlert: {
    es: '{total} pronósticos buenos con {retrainings}. La alerta sonó cuando la línea bajó, así que no esperó una fecha ni gastó entrenamientos antes del cambio.',
    en: '{total} good forecasts with {retrainings}. The alert went off when the line fell, so it didn’t wait for a set date or use up retrainings before the change.',
  },
  goalAlertEarly: {
    es: '{total} pronósticos buenos con {retrainings}. La alerta sonó cuando la línea bajó, sin esperar una fecha.',
    en: '{total} good forecasts with {retrainings}. The alert went off when the line fell, without waiting for a set date.',
  },
  goalEvery: {
    es: '{total} pronósticos buenos con {retrainings}. Esta vez una fecha cayó justo después del cambio. Si el mundo cambia en otra semana, el calendario puede llegar tarde.',
    en: '{total} good forecasts with {retrainings}. This time a date came right after the change. If the world changes in another week, the calendar can be late.',
  },

  totals: {
    es: 'Reglas que ya probó, con 960 pronósticos cada una',
    en: 'Rules you have tried, with 960 forecasts each',
  },
  totalsPolicy: { es: 'Regla', en: 'Rule' },
  totalsRetrained: { es: 'Entrenamientos', en: 'Retrainings' },
  totalsGood: { es: 'Buenos', en: 'Good' },
  totalsMet: { es: 'cumple el reto', en: 'meets the challenge' },
  rowEvery: { es: 'Cada {weeks} semanas', en: 'Every {weeks} weeks' },
  rowAlert: { es: 'Alerta en {level}', en: 'Alert at {level}' },

  retrainedOne: { es: '1 entrenamiento', en: '1 retraining' },
  retrainedMany: { es: '{n} entrenamientos', en: '{n} retrainings' },

  readPlaying: {
    es: 'Pasan las semanas. La línea cuenta los pronósticos buenos de cada una.',
    en: 'The weeks go by. The line counts the good forecasts in each one.',
  },
  readStart: {
    es: 'El modelo acaba de aprender de los datos de seis semanas. En la última, {good} de los 40 puntos caen en su franja. Ahora el modelo empieza a usarse.',
    en: 'The model has just learned from six weeks of data. In the last of those weeks, {good} of the 40 dots fall in their band. Now people start using the model.',
  },
  readStartEvery: {
    es: 'Las fechas ya están fijadas: el modelo se entrenará después de las semanas {weeks}, cambie el mundo o no.',
    en: 'The dates are already set: the model will train after weeks {weeks}, whether the world changes or not.',
  },
  readStartOnce: {
    es: 'La fecha ya está fijada: el modelo se entrenará después de la semana {weeks}, cambie el mundo o no.',
    en: 'The date is already set: the model will train after week {weeks}, whether the world changes or not.',
  },
  readStartAlert: {
    es: 'El modelo se entrenará después de cada semana que quede por debajo de la alerta. Todavía nadie sabe cuáles serán.',
    en: 'The model will train after every week that falls below the alert. Nobody knows yet which weeks those will be.',
  },

  readWeek: {
    es: 'Semana {week}: {good} de 40 pronósticos fueron buenos.',
    en: 'Week {week}: {good} of 40 forecasts were good.',
  },
  readSame: {
    es: 'El mundo todavía se parece a los datos con que aprendió el modelo.',
    en: 'The world still looks like the data the model learned from.',
  },
  readEarly: {
    es: 'El cambio empezó, pero todavía se nota poco.',
    en: 'The change has started, but it barely shows yet.',
  },
  readFalling: {
    es: 'Nadie tocó el modelo. El mundo cambió: la demanda bajó en la mitad de los lugares, y las franjas siguen donde estaban.',
    en: 'Nobody touched the model. The world changed: demand fell in half of the places, and the bands are still where they were.',
  },
  readNoAlarm: {
    es: 'La alerta está en {level} y no suena, así que las franjas se quedan donde están.',
    en: 'The alert is at {level} and stays quiet, so the bands stay where they are.',
  },
  readWaiting: {
    es: 'Según el calendario, el próximo entrenamiento es después de la semana {next}.',
    en: 'The next retraining on the calendar comes after week {next}.',
  },
  readNoDates: {
    es: 'El calendario no tiene más fechas en estas 24 semanas.',
    en: 'The calendar has no more dates in these 24 weeks.',
  },
  readRecovered: {
    es: 'El modelo ya aprendió del mundo nuevo, y las franjas están donde caen los puntos.',
    en: 'The model has learned from the new world, and the bands are where the dots fall.',
  },
  readTrainedEarly: {
    es: 'El modelo se volvió a entrenar, pero las dos últimas semanas eran como las anteriores y había poco que aprender.',
    en: 'The model trained again, but the last two weeks were like the ones before and there was little to learn.',
  },
  readCaughtUp: {
    es: 'El modelo se volvió a entrenar con las dos últimas semanas, y las franjas bajaron hasta los puntos.',
    en: 'The model trained again on the last two weeks, and the bands moved down to the dots.',
  },
  readBehind: {
    es: 'El modelo se volvió a entrenar, pero las dos últimas semanas todavía no mostraban todo el cambio.',
    en: 'The model trained again, but the last two weeks didn’t show the whole change yet.',
  },
  readRetrained: {
    es: 'El modelo se volvió a entrenar con las dos últimas semanas.',
    en: 'The model trained again on the last two weeks.',
  },
  readTrained: {
    es: 'El modelo se volvió a entrenar con las dos últimas semanas, y las franjas casi no se movieron.',
    en: 'The model trained again on the last two weeks, and the bands hardly moved.',
  },
  readAlarm: {
    es: 'Suena la alerta: el modelo se entrena antes de la semana siguiente.',
    en: 'The alert goes off: the model trains before next week.',
  },
  readDate: {
    es: 'El calendario manda entrenar antes de la semana siguiente.',
    en: 'The calendar says to train before next week.',
  },

  readEndNever: {
    es: '{total} de 960 pronósticos fueron buenos. Nadie tocó el modelo, pero el mundo empezó a cambiar en la semana {week} y la línea no se recuperó.',
    en: '{total} of 960 forecasts were good. Nobody touched the model, but the world started to change in week {week} and the line never recovered.',
  },
  readEnd: {
    es: 'Con {retrainings}, {total} de 960 pronósticos fueron buenos. Sin volver a entrenar, fueron {idle}.',
    en: 'With {retrainings}, {total} of 960 forecasts were good. With no retraining, {idle} were.',
  },
  readEndNotDue: {
    es: 'Número de semanas con menos de 30 pronósticos buenos en las que no tocaba entrenar: {weeks}.',
    en: 'Number of weeks with fewer than 30 good forecasts when no training was due: {weeks}.',
  },
  readEndQuiet: {
    es: 'Número de semanas con menos de 30 pronósticos buenos en las que la alerta no sonó: {weeks}.',
    en: 'Number of weeks with fewer than 30 good forecasts when the alert stayed quiet: {weeks}.',
  },
  readEndMany: {
    es: 'El reto admite seis. Entrenamientos antes del cambio, con poco que aprender: {early}.',
    en: 'The challenge allows six. Retrainings before the change, with little to learn: {early}.',
  },

  picture: {
    es: 'Pronósticos buenos por semana, de 40. {label}: el cambio va de la semana {from} a la {to}.',
    en: 'Good forecasts by week, out of 40. {label}: the change runs from week {from} to week {to}.',
  },
  pictureEmpty: {
    es: 'Todavía no ha pasado ninguna semana.',
    en: 'No week has gone by yet.',
  },
  pictureLine: {
    es: 'Hasta la semana {week}: {values}.',
    en: 'Up to week {week}: {values}.',
  },
  pictureAlert: {
    es: 'La línea de la alerta está en {level}.',
    en: 'The alert line is at {level}.',
  },
  picturePlanned: {
    es: 'Banderas previstas después de las semanas: {weeks}.',
    en: 'Flags planned after weeks: {weeks}.',
  },
  pictureFlags: {
    es: 'Banderas de entrenamiento después de las semanas: {weeks}.',
    en: 'Retraining flags after weeks: {weeks}.',
  },
  pictureBox: {
    es: 'En el recuadro, {good} de 40 puntos caen dentro de la franja de su lugar.',
    en: 'In the box, {good} of 40 dots fall inside the band of their place.',
  },
  picturePlaces: {
    es: 'Por debajo de ella: {below}. Por encima: {above}.',
    en: 'Below it: {below}. Above it: {above}.',
  },

  simulated: {
    es: 'Los lugares, la demanda y el modelo son inventados. El modelo es un promedio de cada lugar, y cuando se vuelve a entrenar aprende únicamente de las dos últimas semanas. Uno real usa más datos, y entrenarlo otra vez cuesta horas y dinero.',
    en: 'The places, the demand and the model are invented. The model is an average for each place, and when it trains again it learns from the last two weeks only. A real one uses more data, and training it again costs hours and money.',
  },
} satisfies Record<string, Localized>

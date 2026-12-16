import type { Localized } from '@/lib/i18n/types'
import type { PartId } from '@/lib/labs/value-calculator/types'

/** The share of cases solved, in percent. */
export const SHARES = { min: 0, max: 100, step: 1 } as const

/** How far the strip of months reaches. */
export const STRIP_MONTHS = 24

/** Empty space over the tallest stack when the lab opens. */
export const HEADROOM = 1.3

/** The usual width of a character, as a share of the font size. */
export const CHARACTER = 0.56

/** How far the line of the average passes the sides of an option. */
export const AVERAGE_OVERHANG = 5

/** What a case can cost, from the top of the drawing to the ground. */
export const PARTS: readonly PartId[] = ['people', 'fixed', 'attempts']

/** Each part differs in tone as well as in color, here and in the table. */
export const PART_STYLES: Record<PartId, string> = {
  people: 'fill-signal',
  fixed: 'fill-foreground/40',
  attempts: 'fill-foreground',
}

/**
 * `labels` is the part on the left where the axis and the names of the rows go,
 * as a share of the width, and the options share the rest. The columns of the
 * table under the drawing have the same shares, so each option stands on its
 * own numbers. A 320px screen shrinks the narrow drawing to 254px, and its text
 * is still 12px there. The wide one takes over at 640px (`@min-[40rem]`).
 */
export const FRAMES = {
  narrow: {
    width: 310,
    labels: 0.34,
    building: 56,
    top: 42,
    plot: 132,
    minRung: 26,
    fontSize: 14.65,
    shareRoom: 32,
  },
  wide: {
    width: 640,
    labels: 0.25,
    building: 128,
    top: 42,
    plot: 176,
    minRung: 26,
    fontSize: 12.5,
    shareRoom: 46,
  },
} as const

export const VALUE_CALCULATOR_TEXT = {
  title: { es: 'Lo que cuesta cada caso', en: 'What each case costs' },
  task: {
    es: 'Mueva los controles y compare el costo total de cada opción.',
    en: 'Move the sliders and compare the total cost of each option.',
  },
  howToRead: {
    es: 'El ancho son los casos del mes. A la izquierda van los resueltos y a la derecha, con su número encima, los que quedan para {person}. El alto es lo que cuesta cada caso. El área rellena es lo que se paga.',
    en: 'The width is the month’s cases. Solved ones are on the left. The ones that go to {person} are on the right, with their number on top. The height is what each case costs. The filled area is what gets paid.',
  },
  cheapest: { es: 'Más barata', en: 'Cheapest' },
  inDollars: { es: 'En dólares', en: 'In dollars' },
  fixed: { es: 'Cuota fija', en: 'Fixed fee' },
  attempts: { es: 'Intentos', en: 'Attempts' },
  total: { es: 'Total al mes', en: 'Total a month' },
  average: { es: 'Por caso', en: 'Per case' },
  solves: { es: '{option} resuelve', en: '{option} solves' },
  attempt: {
    es: 'Cada intento de {option}',
    en: 'Each attempt by {option}',
  },
  personCase: { es: 'Cada caso de {person}', en: 'Each case by {person}' },
  volume: { es: '{cases} al mes', en: '{cases} a month' },
  reset: {
    es: 'Volver a los valores del principio',
    en: 'Back to the starting values',
  },
  goal: {
    es: '¿Desde qué porcentaje de casos resueltos {option} es la opción más barata?',
    en: 'From what share of solved cases is {option} the cheapest option?',
  },
  goalHint: {
    es: 'Pista: mueva «{option} resuelve» y fíjese cuándo la marca «Más barata» pasa a otra opción.',
    en: 'Hint: move “{option} solves” and watch when the “Cheapest” mark moves to another option.',
  },
  goalNever: {
    es: 'Con estos valores, {option} nunca es la opción más barata. Vuelva a los valores del principio.',
    en: 'With these values, {option} is never the cheapest option. Go back to the starting values.',
  },
  // An answer that is not right, beside its button. The reading says why.
  goalLower: {
    es: 'No es el {share}: {option} gana desde antes. Baje «{option} resuelve» y responda otra vez.',
    en: 'It’s not {share}: {option} wins before that. Lower “{option} solves” and answer again.',
  },
  goalHigher: {
    es: 'No es el {share}: ahí {option} todavía no gana. Suba «{option} resuelve» y responda otra vez.',
    en: 'It’s not {share}: {option} doesn’t win there yet. Raise “{option} solves” and answer again.',
  },
  goalMet: {
    es: 'Respondió {n}. {finding}',
    en: 'You answered {n}. {finding}',
  },
  payback: {
    es: 'Cuándo se recupera la puesta en marcha',
    en: 'When the setup pays for itself',
  },
  paybackHelp: {
    es: 'La bandera marca el mes en que el ahorro frente a «{first}» ya cubre lo que costó empezar.',
    en: 'The flag marks the month when the savings compared with “{first}” cover what it cost to start.',
  },
  never: { es: 'nunca', en: 'never' },
  picture: {
    es: '{count} {cases} al mes con cada opción. {options} La más barata es «{best}».',
    en: '{count} {cases} a month with each option. {options} The cheapest is “{best}”.',
  },
  pictureToday: {
    es: '{option}: {person} termina {left}, a {average} por caso.',
    en: '{option}: {person} finishes {left}, at {average} a case.',
  },
  pictureOption: {
    es: '{option}: resuelve el {share} y deja {left} para {person}; el promedio es de {average} por caso.',
    en: '{option}: it solves {share} and leaves {left} for {person}; the average is {average} a case.',
  },
  best: {
    es: 'La opción más barata es «{best}»: {total} al mes, {perCase} por caso.',
    en: 'The cheapest option is “{best}”: {total} a month, {perCase} a case.',
  },
  bestPeople: {
    es: 'De ese total, {people} son de los casos que termina {person}.',
    en: 'Of that total, {people} is for cases finished by {person}.',
  },
  bestAllPeople: {
    es: 'Todos los casos los termina {person}.',
    en: 'Every case is finished by {person}.',
  },
  bestNoPeople: {
    es: 'No queda ningún caso para {person}.',
    en: 'No cases are left for {person}.',
  },
  // The volume only changes what the fee adds to each case.
  feePerCase: {
    es: 'Con {count} {cases} al mes, la cuota fija de {option} añade {fee} a cada caso.',
    en: 'With {count} {cases} a month, the fixed fee of {option} adds {fee} to each case.',
  },
  cheapAttempt: {
    es: '{option} cobra menos por intento, pero cuesta más al mes porque deja {left} {cases} sin resolver.',
    en: '{option} charges less for each attempt but costs more a month, because it leaves {left} {cases} unsolved.',
  },
  solvedMoved: {
    es: 'Con el {share}, {option} deja {left} {cases} para {person} y cuesta {total} al mes{change}.',
    en: 'At {share}, {option} leaves {left} {cases} for {person} and costs {total} a month{change}.',
  },
  solvedAll: {
    es: 'Con el {share}, {option} no deja {cases} para {person} y cuesta {total} al mes{change}.',
    en: 'At {share}, {option} leaves no {cases} for {person} and costs {total} a month{change}.',
  },
  moreThan: {
    es: ', {change} más que con el {from}',
    en: ', {change} more than at {from}',
  },
  lessThan: {
    es: ', {change} menos que con el {from}',
    en: ', {change} less than at {from}',
  },
  isBest: { es: 'Es la más barata.', en: 'It is the cheapest.' },
  bestIs: {
    es: 'La más barata es «{best}», con {total}.',
    en: 'The cheapest is “{best}”, at {total}.',
  },
  attemptUp: {
    es: 'Cada intento de {option} pasó de {from} a {to}, y su costo mensual subió {change}.',
    en: 'Each attempt by {option} went from {from} to {to}, and its monthly cost went up by {change}.',
  },
  attemptDown: {
    es: 'Cada intento de {option} pasó de {from} a {to}, y su costo mensual bajó {change}.',
    en: 'Each attempt by {option} went from {from} to {to}, and its monthly cost went down by {change}.',
  },
  pointAfterUp: {
    es: 'Un punto más de casos resueltos lo baja {point}.',
    en: 'One more point of solved cases brings it down by {point}.',
  },
  pointAfterDown: {
    es: 'Un punto más de casos resueltos lo baja otros {point}.',
    en: 'One more point of solved cases brings it down by another {point}.',
  },
  paid: {
    es: 'La puesta en marcha de {option} se recupera en {time}.',
    en: 'The setup of {option} pays for itself in {time}.',
  },
  wrongEarly: {
    es: 'Con el {share}, la más barata es «{best}». Busque el primer punto en el que gana {option}.',
    en: 'At {share}, the cheapest is “{best}”. Look for the first point where {option} wins.',
  },
  wrongTie: {
    es: 'Con el {share}, {option} y {best} cuestan lo mismo. Busque el primer punto en el que gana {option}.',
    en: 'At {share}, {option} and {best} cost the same. Look for the first point where {option} wins.',
  },
  wrongLate: {
    es: 'Con el {share}, {option} ya es la más barata, y con el {before} también. Busque el primer punto en el que gana.',
    en: 'At {share}, {option} is already the cheapest, and at {before} too. Look for the first point where it wins.',
  },
  simulated: {
    es: 'Todos los precios y porcentajes son inventados. La cuenta no incluye lo que cuesta un error, revisar las respuestas ni mantener el sistema. Un caso sin resolver también le cuesta tiempo a quien espera la respuesta.',
    en: 'All prices and percentages are invented. The total leaves out the cost of a mistake, of reviewing answers and of looking after the system. An unsolved case also means a longer wait for whoever needs the answer.',
  },
} satisfies Record<string, Localized>

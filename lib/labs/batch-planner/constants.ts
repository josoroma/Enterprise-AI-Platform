import type { Localized } from '@/lib/i18n/types'
import type { Frame } from '@/lib/labs/batch-planner/types'

/** The longest a batch can take. What is not done by then expires. */
export const BATCH_HOURS = 24

/** What a request costs in each way, as a share of the standard price. */
export const PRICE = { direct: 1, batch: 0.5 } as const

export const DAYS_IN_MONTH = 30

/**
 * The hours at which the requests of the drawing arrive. The first one just
 * misses a batch, so no other waits longer.
 */
export const MOMENTS = [0, 5, 11, 19] as const

/** The hours the drawing has room for, and the ones it names. */
export const SPAN = 80
export const TICKS = [0, 24, 48, 72] as const

/** A unit is a pixel on a 375px phone. The wide one is for a lab with room. */
export const FRAMES = {
  narrow: {
    width: 310,
    height: 238,
    left: 25,
    hour: 3.45,
    axisY: 30,
    worst: { titleY: 58, flagY: 80, barY: 88, bar: 22, sumY: 128 },
    rest: { titleY: 160, barY: 172, bar: 12, gap: 23 },
    wait: 4,
  },
  wide: {
    width: 640,
    height: 302,
    left: 32,
    hour: 7.4,
    axisY: 34,
    worst: { titleY: 68, flagY: 94, barY: 104, bar: 30, sumY: 156 },
    rest: { titleY: 198, barY: 214, bar: 16, gap: 30 },
    wait: 6,
  },
} satisfies Record<string, Frame>

/** Keeps words readable over the lines of the batches. */
export const HALO = 'stroke-card [paint-order:stroke] [stroke-width:5px]'

/** A check and a cross around their center, on a disk of radius 8. */
export const MARKS = {
  onTime: 'm-3.4 .3 2.4 2.4 4.4-5',
  late: 'm-2.7-2.7 5.4 5.4m0-5.4-5.4 5.4',
} as const

/** A letter whose right edge is at 0. */
export const ENVELOPE = 'M-17-5.5h14v11h-14zm0 .5 7 5.5 7-5.5'

export const BATCH_PLANNER_TEXT = {
  title: {
    es: '¿Cada cuánto sale un lote?',
    en: 'How often should a batch leave?',
  },
  task: {
    es: 'Elija cómo enviar cada trabajo y mire qué le pasa a la solicitud que más espera.',
    en: 'Choose how to send each job, and watch the request that waits the longest.',
  },
  cases: { es: 'Trabajos por enviar', en: 'Jobs to send' },
  question: { es: '¿Cómo lo envía?', en: 'How do you send it?' },
  batch: { es: 'En lotes', en: 'In batches' },
  direct: { es: 'Una por una', en: 'One by one' },
  interval: { es: 'Sale un lote cada', en: 'A batch leaves every' },
  noInterval: {
    es: 'Cada solicitud sale en cuanto llega, sin esperar un lote.',
    en: 'Each request goes out as soon as it arrives, with no batch to wait for.',
  },
  another: { es: 'Resolver otro trabajo', en: 'Solve another job' },

  worst: {
    es: 'Peor caso: un lote acaba de salir',
    en: 'Worst case: a batch has just left',
  },
  worstDirect: {
    es: 'Sale en cuanto llega',
    en: 'It leaves as soon as it arrives',
  },
  rest: {
    es: 'Otras, según la hora a la que llegan',
    en: 'Others, depending on when they arrive',
  },
  sum: {
    es: 'Espera {wait} h + lote {batch} h =',
    en: 'Waits {wait} h + batch {batch} h =',
  },
  total: { es: 'hasta {total} h', en: 'up to {total} h' },
  sumDirect: { es: 'Vuelve', en: 'Back' },
  totalDirect: { es: 'en segundos', en: 'in seconds' },
  due: { es: 'Plazo: {time}', en: 'Deadline: {time}' },
  describeBatch: {
    es: 'Línea de tiempo con cuatro solicitudes. Sale un lote cada {interval}. En el peor caso, una solicitud vuelve {total} después de llegar, y el plazo es de {deadline}. Fuera de plazo: {late} de {all}.',
    en: 'Timeline with four requests. A batch leaves every {interval}. In the worst case, a request comes back {total} after it arrives, and the deadline is {deadline}. Past the deadline: {late} of {all}.',
  },
  describeDirect: {
    es: 'Línea de tiempo con cuatro solicitudes. Cada una sale en cuanto llega y vuelve en segundos. El plazo es de {deadline}. Fuera de plazo: {late} de {all}.',
    en: 'Timeline with four requests. Each one leaves as soon as it arrives and is back in seconds. The deadline is {deadline}. Past the deadline: {late} of {all}.',
  },

  legendLeave: { es: 'Sale un lote', en: 'A batch leaves' },
  legendWait: { es: 'Espera el próximo lote', en: 'Waits for the next batch' },
  legendBatch: {
    es: 'En el lote, hasta 24 horas',
    en: 'In the batch, up to 24 hours',
  },
  legendDue: { es: 'Plazo', en: 'Deadline' },

  late: { es: 'Llega tarde.', en: 'Too late.' },
  lateFix: {
    es: 'En el peor caso vuelve {late} después del plazo. Con lotes más seguidos se espera menos.',
    en: 'In the worst case it comes back {late} after the deadline. With more frequent batches, the wait is shorter.',
  },
  lateNever: {
    es: 'Un lote puede tardar 24 horas después de salir, y el plazo es de {deadline}. Ninguno de estos intervalos alcanza.',
    en: 'A batch can take 24 hours once it has left, and the deadline is {deadline}. None of these intervals is short enough.',
  },
  tooOften: {
    es: 'Cumple, pero salen lotes de más.',
    en: 'On time, but with more batches than needed.',
  },
  tooOftenWhy: {
    es: 'Son {count} lotes al mes que hay que preparar y recoger. Un intervalo más largo también cumple, al mismo precio.',
    en: 'That is {count} batches a month to prepare and collect. A longer interval also meets the deadline, at the same price.',
  },
  tooDear: {
    es: 'Cumple, pero paga el doble.',
    en: 'On time, at twice the price.',
  },
  tooDearWhy: {
    es: 'El plazo es de {deadline} y alcanza para un lote, que cuesta la mitad.',
    en: 'The deadline is {deadline}. That is enough for a batch, which costs half.',
  },
  good: { es: 'Correcto.', en: 'Correct.' },
  goodMargin: {
    es: 'La peor vuelve en {total} h como máximo, y el plazo es de {due} h.',
    en: 'The worst one is back within {total} h, and the deadline is {due} h.',
  },
  goodNext: {
    es: 'Con un lote cada {next} h llegaría tarde.',
    en: 'With a batch every {next} h it would be late.',
  },

  price: {
    es: 'Precio de las mismas solicitudes',
    en: 'Price of the same requests',
  },

  readBatch: {
    es: 'La solicitud que llega justo después de un lote espera {interval} al siguiente, y ese lote puede tardar {batch} más: hasta {total} en total. Las otras esperan menos, pero el plazo vale para todas. Fuera de plazo: {late} de {all}.',
    en: 'The request that arrives just after a batch waits {interval} for the next one, and that batch can take {batch} more: up to {total} in all. The others wait less, but the deadline applies to all of them. Past the deadline: {late} of {all}.',
  },
  readDirect: {
    es: 'Cada solicitud sale en cuanto llega y vuelve en segundos. No espera ningún lote y tampoco tiene descuento.',
    en: 'Each request goes out as soon as it arrives and comes back in seconds. It waits for no batch, and it gets no discount.',
  },
  goal: {
    es: 'Envíe cada trabajo al precio más bajo que siempre cumple su plazo. Si va en lotes, con el intervalo más largo posible.',
    en: 'Send each job at the lowest price that always meets its deadline. If it goes in batches, use the longest interval you can.',
  },
  hint: {
    es: 'Reste del plazo las 24 horas que puede tardar un lote. Lo que queda es lo máximo que una solicitud puede esperar al siguiente.',
    en: 'Subtract from the deadline the 24 hours a batch can take. What is left is the longest a request can wait for the next one.',
  },
  note: {
    es: 'Los trabajos, las horas de llegada y los plazos son inventados. El máximo de 24 horas y la mitad de precio son los de la Message Batches API. El dibujo supone el máximo: la mayoría de los lotes termina en menos de una hora, sin garantía, y lo que no se procesa en 24 horas vence y hay que enviarlo otra vez.',
    en: 'The jobs, the arrival times and the deadlines are invented. The 24-hour maximum and the half price are those of the Message Batches API. The drawing assumes the maximum: most batches finish in less than an hour, with no guarantee, and what is not processed within 24 hours expires and has to be sent again.',
  },
} satisfies Record<string, Localized>

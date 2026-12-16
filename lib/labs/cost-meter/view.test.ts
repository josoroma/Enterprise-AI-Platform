import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import type { MeterState } from '@/lib/labs/cost-meter/types'
import {
  answerMeter,
  compareWays,
  loadJob,
  moveMeter,
  startMeter,
} from '@/lib/labs/cost-meter/utils'
import {
  describeChart,
  describeGoal,
  describeParts,
  describeSimulated,
  formatAmount,
  formatCost,
  listOrder,
  nameCosts,
  readMeter,
} from '@/lib/labs/cost-meter/view'
import type { CostMeterSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const bill = labSample('cost-meter', 'genai-costs')
const custom = labSample('cost-meter', 'customization-tradeoffs')

const at = (state: MeterState, spec: CostMeterSpec, requests: number) =>
  moveMeter(state, 'volume', { place: requests / spec.volume.step })
const read = (spec: CostMeterSpec, state: MeterState, locale: Locale) =>
  readMeter(spec, state, compareWays(spec, state), locale)
const goalOf = (spec: CostMeterSpec, state: MeterState, locale: Locale) =>
  describeGoal(spec, state, compareWays(spec, state), locale)

const chat = startMeter(bill)
const cache = (state: MeterState, isCached = true) =>
  moveMeter(state, 'cache', { isCached })

describe('readMeter', () => {
  it.each<[string, CostMeterSpec, MeterState, string, string]>([
    [
      'the start, with a plan that answers too late',
      bill,
      chat,
      'Con 200,000 solicitudes al mes gana «Estándar»: 600 dólares. Le sigue «Capacidad reservada», con 900 dólares. «Por lotes» cuesta menos, pero responde más tarde y aquí alguien está esperando.',
      'With 200,000 requests a month, “Standard” wins: $600. Next is “Reserved capacity”, at $900. “Batch” costs less, but it answers later and somebody is waiting here.',
    ],
    [
      'a tie',
      bill,
      at(chat, bill, 300_000),
      'Aquí «Estándar» y «Capacidad reservada» cuestan lo mismo: 900 dólares. De este punto en adelante gana «Capacidad reservada».',
      'Here “Standard” and “Reserved capacity” cost the same: $900. From this point on, “Reserved capacity” wins.',
    ],
    [
      'a tie whose winner loses again',
      custom,
      at(startMeter(custom), custom, 70_000),
      'Aquí «Modelo grande, prompt largo» y «Modelo pequeño con ajuste fino» cuestan lo mismo: 5,040 dólares. De este punto hasta 200,000 gana «Modelo pequeño con ajuste fino».',
      'Here “Large model, long prompt” and “Small model, fine-tuned” cost the same: $5,040. From this point up to 200,000, “Small model, fine-tuned” wins.',
    ],
    [
      'the night job',
      bill,
      loadJob(bill, 'nightly', chat),
      'Con 10,000 solicitudes al mes gana «Por lotes»: 21 dólares. Le sigue «Estándar», con 42 dólares.',
      'With 10,000 requests a month, “Batch” wins: $21. Next is “Standard”, at $42.',
    ],
    [
      'the cache',
      bill,
      cache(chat),
      'Con la caché, cada solicitud pasó de 0.003 dólares a 0.00165 dólares. La parte repetida casi no se paga. El cruce quedó más a la derecha.',
      'With the cache, each request went from $0.003 to $0.00165. The repeated part costs almost nothing. The crossing moved to the right.',
    ],
    [
      'the cache, when it changes the winner',
      bill,
      cache(loadJob(bill, 'election', chat)),
      'Con la caché, cada solicitud pasó de 0.003 dólares a 0.00165 dólares. La parte repetida casi no se paga. El cruce se movió a la derecha y ahora aquí gana «Estándar»: 660 dólares.',
      'With the cache, each request went from $0.003 to $0.00165. The repeated part costs almost nothing. The crossing moved to the right, and now “Standard” wins here: $660.',
    ],
    [
      'the cache turned off again',
      bill,
      cache(chat, false),
      'Sin la caché, la parte repetida se paga completa y cada solicitud cuesta 0.003 dólares. El cruce volvió a la izquierda.',
      'Without the cache, the repeated part is paid in full and each request costs $0.003. The crossing moved back to the left.',
    ],
    [
      'the cache turned off, when that changes the winner',
      bill,
      cache(loadJob(bill, 'election', chat), false),
      'Sin la caché, la parte repetida se paga completa y cada solicitud cuesta 0.003 dólares. El cruce volvió a la izquierda y ahora aquí gana «Capacidad reservada»: 900 dólares.',
      'Without the cache, the repeated part is paid in full and each request costs $0.003. The crossing moved back to the left, and now “Reserved capacity” wins here: $900.',
    ],
    [
      'the cache turned off at the crossing, where nobody wins',
      bill,
      cache(at(chat, bill, 300_000), false),
      'Sin la caché, la parte repetida se paga completa y cada solicitud cuesta 0.003 dólares. Aquí «Estándar» y «Capacidad reservada» cuestan lo mismo: 900 dólares. De este punto en adelante gana «Capacidad reservada».',
      'Without the cache, the repeated part is paid in full and each request costs $0.003. Here “Standard” and “Reserved capacity” cost the same: $900. From this point on, “Reserved capacity” wins.',
    ],
    [
      'the cache of a job that repeats nothing',
      bill,
      cache(loadJob(bill, 'nightly', chat)),
      'Este trabajo no repite nada, así que la caché no cambia lo que cuesta: 0.0042 dólares por solicitud.',
      'This job repeats nothing, so the cache does not change what it costs: $0.0042 a request.',
    ],
    [
      'a longer request',
      bill,
      moveMeter(chat, 'length', { answer: 500 }),
      'Cada solicitud cuesta ahora 0.004 dólares. Con 200,000 solicitudes al mes gana «Estándar»: 800 dólares.',
      'Each request now costs $0.004. With 200,000 requests a month, “Standard” wins: $800.',
    ],
    [
      'the months',
      custom,
      moveMeter(startMeter(custom), 'months', { months: 1 }),
      'En 1 mes, con 20,000 solicitudes al mes, gana «Modelo grande, prompt largo»: 240 dólares. Mientras más meses, más a la izquierda se dobla la línea gruesa, porque el costo de la preparación se reparte entre más solicitudes.',
      'Over 1 month, with 20,000 requests a month, “Large model, long prompt” wins: $240. The more months, the farther left the thick line bends, because the cost of preparation is spread over more requests.',
    ],
    [
      'an answer that is too low',
      bill,
      answerMeter(bill, chat),
      'Con 200,000 solicitudes gana «Estándar». Busque dónde la línea gruesa pasa a «Capacidad reservada».',
      'With 200,000 requests, “Standard” wins. Look for where the thick line switches to “Reserved capacity”.',
    ],
    [
      'an answer that is too high',
      bill,
      answerMeter(bill, at(chat, bill, 310_000)),
      'Con 310,000 solicitudes, «Capacidad reservada» ya gana, pero empieza a ganar con menos.',
      'With 310,000 requests, “Reserved capacity” already wins, but it starts winning with fewer.',
    ],
  ])('explains %s', (_, spec, state, es, en) => {
    expect(read(spec, state, 'es')).toBe(es)
    expect(read(spec, state, 'en')).toBe(en)
  })

  it('says when the crossing leaves the chart', () => {
    const short = moveMeter(chat, 'length', { fresh: 100, answer: 50 })
    expect(read(bill, cache(short), 'es')).toContain(
      'El cruce quedó fuera del gráfico.',
    )
    expect(read(bill, answerMeter(bill, cache(short)), 'es')).toContain(
      'no gana en ningún punto del gráfico',
    )
  })
})

describe('describeGoal', () => {
  const found = answerMeter(bill, at(chat, bill, 300_000))

  it.each(LOCALES)('asks, and then gives the finding, in %s', (locale) => {
    expect(goalOf(bill, chat, locale)).toContain(
      bill.plans.find(({ id }) => id === bill.goal)?.name[locale],
    )
    expect(goalOf(bill, chat, locale)).not.toContain('300,000')
    expect(goalOf(bill, found, locale)).toBe(bill.finding[locale])
    // Moving along the lines does not change where they cross.
    expect(goalOf(bill, at(found, bill, 0), locale)).toBe(bill.finding[locale])
  })

  it('gives the new crossing once the lines are others', () => {
    expect(goalOf(bill, cache(found), 'es')).toBe(
      'Con los controles como están ahora, «Capacidad reservada» conviene desde 550,000 solicitudes al mes.',
    )
    const nightly = loadJob(bill, 'nightly', found)
    expect(goalOf(bill, nightly, 'es')).toContain('desde 430,000')
    const short = moveMeter(found, 'length', { fresh: 100, answer: 50 })
    expect(goalOf(bill, cache(short), 'es')).toContain('no conviene')
  })
})

describe('listOrder', () => {
  const rows = (state: MeterState) => listOrder(compareWays(bill, state), 'es')

  it('goes down to the cheapest, with the late plan apart', () => {
    expect(rows(chat).map(({ id, cost, tag }) => [id, cost, tag])).toEqual([
      ['priority', '1,050 dólares', null],
      ['reserved', '900 dólares', null],
      ['standard', '600 dólares', 'Gana'],
      ['batch', '300 dólares', 'Responde más tarde, y aquí alguien espera.'],
    ])
  })

  // So the task asks for the cheapest one that suits the job, not the lowest.
  it('gives the win to a plan that costs more than the late one', () => {
    const { offers, late, cheapest } = compareWays(bill, chat)
    expect(cheapest.map(({ id }) => id)).toEqual(['standard'])
    expect(late[0]?.cost).toBeLessThan(offers[0]?.cost ?? 0)
  })

  it('names a tie', () => {
    const tags = rows(at(chat, bill, 300_000)).map(({ tag }) => tag)
    expect(tags.slice(0, 3)).toEqual([null, 'Empate', 'Empate'])
  })

  it('says why the cache leaves the late plan where it was', () => {
    const batch = rows(cache(chat)).at(-1)
    expect(batch).toMatchObject({
      cost: '300 dólares',
      tag: 'Responde más tarde, y aquí alguien espera. No usa la caché.',
    })
    const nightly = rows(cache(loadJob(bill, 'nightly', chat)))
    expect(nightly.at(-1)).toMatchObject({ id: 'batch', tag: 'Gana' })
  })
})

describe('the words of the drawings', () => {
  it('say the order at the line and who wins where', () => {
    expect(describeChart(bill, chat, compareWays(bill, chat), 'en')).toBe(
      'Chart with one cost line for each option, by requests a month. The vertical line is at 200,000. There, from the cheapest to the most expensive: Standard, $600; Reserved capacity, $900; Priority, $1,050. “Standard” wins up to 300,000 requests, and “Reserved capacity” with more. Out of the comparison, because it answers later: Batch, $300.',
    )
  })

  it('say that a crossing between two places of the slider is near one', () => {
    const cached = cache(chat)
    expect(
      describeChart(bill, cached, compareWays(bill, cached), 'es'),
    ).toMatch(
      'Gana «Estándar» hasta cerca de 550,000 solicitudes, y «Capacidad reservada» con más.',
    )
  })

  it('give the money of each part of a request', () => {
    expect(describeParts(bill, cache(chat), 'es')).toMatchObject({
      total: '0.00165 dólares',
      parts: [
        { tokens: '1,500 tokens', money: '0.00015 dólares', amount: '0.00015' },
        { tokens: '500 tokens', money: '0.0005 dólares' },
        { tokens: '250 tokens', money: '0.001 dólares' },
      ],
    })
  })

  it.each(LOCALES)('leave no hole in %s', (locale) => {
    const long = cache(moveMeter(chat, 'length', { fresh: 4000, answer: 1000 }))
    const texts = [
      [bill, chat],
      [bill, long],
      [bill, at(long, bill, 0)],
      [custom, startMeter(custom)],
      [custom, at(startMeter(custom), custom, custom.volume.max)],
    ] as const
    for (const [spec, state] of texts)
      for (const text of [
        read(spec, state, locale),
        goalOf(spec, state, locale),
        describeChart(spec, state, compareWays(spec, state), locale),
        describeSimulated(spec, locale),
        nameCosts(spec, state, locale),
      ])
        expect(text).not.toMatch(/undefined|NaN|\{\w+\}|null/)
  })
})

describe('the money', () => {
  it('has cents only where they change something', () => {
    expect(formatCost(73.5, 'es')).toBe('73.50 dólares')
    expect(formatCost(1050, 'es')).toBe('1,050 dólares')
    expect(formatCost(0, 'en')).toBe('$0')
    expect(formatAmount(42, 'en')).toBe('42')
    expect(formatAmount(73.5, 'en')).toBe('73.50')
  })

  it('rounds a half up, whatever the sum left behind', () => {
    // 1.75 times 200,000 requests of 0.00145 is 507.50, not 507.49999.
    const cost = 1.75 * 200_000 * (0.00015 + 0.0005 + 0.0008)
    expect(cost).toBeLessThan(507.5)
    expect(formatCost(cost, 'es')).toBe('508 dólares')
    expect(formatAmount(cost, 'es')).toBe('508')
    // Priority here is 70.875, and the sum leaves a hair less.
    const lengths = { fresh: 150, answer: 300 }
    const night = moveMeter(loadJob(bill, 'nightly', chat), 'length', lengths)
    const rows = listOrder(compareWays(bill, at(night, bill, 30_000)), 'en')
    expect(rows.map(({ cost: text }) => text)).toContain('$70.88')
  })
})

import { describe, expect, it } from 'vitest'

import {
  formatDay,
  formatList,
  formatMoney,
  formatNumber,
  formatPercent,
  formatTime,
  isoDay,
  lowerFirst,
  quote,
  upperFirst,
} from '@/lib/format/utils'

describe('format', () => {
  it('writes numbers the same way in both editions', () => {
    expect(formatNumber(8192, 'es')).toBe('8,192')
    expect(formatNumber(8192, 'en')).toBe('8,192')
    expect(formatNumber(4.7, 'es', 1)).toBe('4.7')
  })

  it('quotes as each edition does', () => {
    expect(quote('Sí', 'es')).toBe('«Sí»')
    expect(quote('Yes', 'en')).toBe('“Yes”')
  })

  it('puts a label inside a sentence and leaves acronyms alone', () => {
    expect(lowerFirst('Código', 'es')).toBe('código')
    expect(lowerFirst('A card number', 'en')).toBe('a card number')
    expect(lowerFirst('API key', 'en')).toBe('API key')
    expect(lowerFirst('S3 bucket', 'en')).toBe('S3 bucket')
    expect(lowerFirst('', 'en')).toBe('')
  })

  it('makes a label of a phrase', () => {
    expect(upperFirst('últimos pedidos', 'es')).toBe('Últimos pedidos')
    expect(upperFirst('', 'es')).toBe('')
  })

  it('writes a day without shifting it across time zones', () => {
    expect(formatDay('2026-12-15', 'es')).toBe('15 de diciembre de 2026')
    expect(formatDay('2026-12-15', 'en')).toBe('December 15, 2026')
  })

  it('writes the day where the reader is, not the one in Greenwich', () => {
    expect(isoDay(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
    expect(isoDay(new Date(2026, 11, 15, 0, 1))).toBe('2026-12-15')
  })

  it('writes one minute and many in both languages', () => {
    expect([1, 90].map((value) => formatTime(value, 'minute', 'es'))).toEqual([
      '1 minuto',
      '90 minutos',
    ])
    expect([1, 90].map((value) => formatTime(value, 'minute', 'en'))).toEqual([
      '1 minute',
      '90 minutes',
    ])
  })

  it.each([
    ['hour', '1 hora', '1 hour', '24 horas', '24 hours'],
    ['day', '1 día', '1 day', '24 días', '24 days'],
    ['week', '1 semana', '1 week', '24 semanas', '24 weeks'],
    ['month', '1 mes', '1 month', '24 meses', '24 months'],
    ['year', '1 año', '1 year', '24 años', '24 years'],
  ] as const)('writes one %s and many', (unit, uno, one, muchos, many) => {
    expect([1, 24].map((value) => formatTime(value, unit, 'es'))).toEqual([
      uno,
      muchos,
    ])
    expect([1, 24].map((value) => formatTime(value, unit, 'en'))).toEqual([
      one,
      many,
    ])
  })

  it.each([
    // Whole dollars have no cents, and cents always have two digits.
    [36, 2, '36 dólares', '$36'],
    [18_300, 2, '18,300 dólares', '$18,300'],
    [4.5, 2, '4.50 dólares', '$4.50'],
    [1, 2, '1 dólar', '$1'],
    [-1, 2, '-1 dólar', '-$1'],
    [0.999, 2, '1 dólar', '$1'],
    [21, 2, '21 dólares', '$21'],
    [0, 2, '0 dólares', '$0'],
    [1852.4, 0, '1,852 dólares', '$1,852'],
    // The prices of one request in the cost lab.
    [0.003, 5, '0.003 dólares', '$0.003'],
    [0.00165, 5, '0.00165 dólares', '$0.00165'],
    [-60, 2, '-60 dólares', '-$60'],
    [-0.001, 2, '0 dólares', '$0'],
  ])('writes %d dollars with up to %i decimals', (value, decimals, es, en) => {
    expect(formatMoney(value, 'es', decimals)).toBe(es)
    expect(formatMoney(value, 'en', decimals)).toBe(en)
  })

  it('shows cents unless it is told otherwise', () => {
    expect(formatMoney(37.5, 'es')).toBe('37.50 dólares')
    expect(formatMoney(37.5, 'en')).toBe('$37.50')
  })

  it('rounds percentages', () => {
    expect(formatPercent(0.825)).toBe('83%')
    expect(formatPercent(0.835, 1)).toBe('83.5%')
    expect(formatPercent(0.95, 1)).toBe('95%')
  })

  it.each([
    [['B'], 'B', 'B'],
    [['B', 'C'], 'B y C', 'B and C'],
    [['B', 'C', 'D'], 'B, C y D', 'B, C and D'],
    [['edad', 'ingreso'], 'edad e ingreso', 'edad and ingreso'],
  ])('joins %j as the course writes it', (items, es, en) => {
    expect(formatList(items, 'es')).toBe(es)
    expect(formatList(items, 'en')).toBe(en)
  })
})

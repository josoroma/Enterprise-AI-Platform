import { describe, expect, it } from 'vitest'

import { wrapLines } from '@/lib/labs/text'

describe('wrapLines', () => {
  it('breaks between words and fills each line', () => {
    expect(wrapLines('Leer el contrato de la boda', 12, 3)).toEqual([
      'Leer el',
      'contrato de',
      'la boda',
    ])
    expect(wrapLines('Leer', 12, 3)).toEqual(['Leer'])
  })

  it('ends in an ellipsis when the lines are not enough', () => {
    const lines = wrapLines('Leer el contrato de la boda', 12, 2)
    expect(lines).toEqual(['Leer el', 'contrato de…'])
    expect(lines.every((line) => line.length <= 12)).toBe(true)
  })

  it('drops the word that leaves no room for the ellipsis', () => {
    expect(wrapLines('Leer el contrato de la boda', 11, 2)).toEqual([
      'Leer el',
      'contrato…',
    ])
    expect(wrapLines('Responsabilidades compartidas', 10, 1)).toEqual([
      'Responsab…',
    ])
  })

  it('keeps every line it returns within the width', () => {
    const text =
      'Responsabilidades compartidas entre AWS y quien usa el servicio'
    for (const width of [18, 22, 34])
      for (const count of [1, 2, 3])
        for (const line of wrapLines(text, width, count))
          expect(line.length, line).toBeLessThanOrEqual(width)
  })
})

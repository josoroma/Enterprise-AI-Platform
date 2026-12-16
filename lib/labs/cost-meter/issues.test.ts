import { describe, expect, it } from 'vitest'

import { answerAtStart, costMeterIssues } from '@/lib/labs/cost-meter/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('cost-meter', 'genai-costs')

describe('costMeterIssues', () => {
  it('works out the volume each lesson asks for', () => {
    expect(answerAtStart(spec)).toBe(300_000)
    expect(
      answerAtStart(labSample('cost-meter', 'customization-tradeoffs')),
    ).toBe(70_000)
  })

  it('reports a slider that opens on the answer', () => {
    const volume = { ...spec.volume, start: 300_000 }
    expect(costMeterIssues({ ...spec, volume })).toEqual([
      'The plan starts to win at a volume that is not 0 or the first one shown',
    ])
  })

  it('reports a finding with another number', () => {
    const finding = { es: 'Desde 290,000', en: 'From 290,000' }
    expect(costMeterIssues({ ...spec, finding })).toEqual([
      'The finding gives the volume that the lab works out',
    ])
  })

  it.each([
    ['270,000', false],
    ['70,0001', false],
    ['70,000,000', false],
    ['70,000', true],
    ['70,000, or more', true],
    ['70,000.', true],
  ])('reads “From %s” as the whole number', (number, isRight) => {
    const custom = labSample('cost-meter', 'customization-tradeoffs')
    const finding = { es: `Desde ${number}`, en: `From ${number}` }
    expect(costMeterIssues({ ...custom, finding })).toHaveLength(
      isRight ? 0 : 1,
    )
  })
})

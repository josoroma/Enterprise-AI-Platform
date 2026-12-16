import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  GROUP_BALANCE_TEXT as TEXT,
  SHARES,
} from '@/lib/labs/group-balance/constants'
import type { BalanceState } from '@/lib/labs/group-balance/types'
import { changeBalance, startBalance } from '@/lib/labs/group-balance/utils'
import { describeBalance } from '@/lib/labs/group-balance/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('group-balance', 'data-bias-and-variance')

const show = (change: Partial<BalanceState>, locale: 'es' | 'en' = 'es') =>
  describeBalance({
    spec,
    state: changeBalance(startBalance(), change),
    locale,
  })

describe('the reading', () => {
  it.each([
    [{}, 'El modelo acierta el 89% de las veces. Parece un buen resultado.'],
    [
      { share: 40 },
      'El modelo acierta el 85% de las veces. Ese número no dice cómo le va a cada grupo.',
    ],
    [
      { isOpen: true },
      'Ciudad: 93%. Zona rural: 53%. El promedio escondía esa diferencia, porque solo 1 de cada 10 estudiantes es del grupo Zona rural.',
    ],
    [
      { isOpen: true, share: 0 },
      'Con menos ejemplos, el grupo Zona rural baja a 39%. El promedio casi no se mueve: 89%.',
    ],
    [
      { isOpen: true, share: 20 },
      'Con más ejemplos, el grupo Zona rural sube a 61%. El grupo Ciudad queda en 92%.',
    ],
    [
      { isOpen: true, share: 40 },
      'Con más ejemplos, el grupo Zona rural sube a 84%, pero el grupo Ciudad baja a 85%. Cada ejemplo que entra reemplaza a uno del otro grupo.',
    ],
    [
      { isOpen: true, hasExtra: true },
      'Con el dato «Lecciones descargadas», el grupo Zona rural pasa de 53% a 86% y el grupo Ciudad queda en 94%. Ese dato le dice al modelo algo que los otros dos no le decían.',
    ],
    [
      { isOpen: true, hasExtra: true, share: 0 },
      'El grupo Zona rural apenas llega a 45%. Sin ejemplos de ese grupo, el modelo no aprende qué significa ahí el dato nuevo.',
    ],
  ])('follows what the reader chose: %o', (change, text) => {
    expect(show(change).reading).toBe(text)
  })
})

describe('the challenge', () => {
  it('points to the next thing to try', () => {
    const hint = (change: Partial<BalanceState>) => show(change).goal.hint
    expect(hint({})).toBe(TEXT.hintOpen.es)
    expect(hint({ isOpen: true })).toBe(TEXT.hintExamples.es)
    expect(hint({ isOpen: true, share: 40 })).toBe(TEXT.hintExtra.es)
    expect(hint({ isOpen: true, hasExtra: true })).toContain('Zona rural')
  })

  it('ends with what the lesson wants noticed', () => {
    expect(show({}).goal).toMatchObject({ reached: false, text: TEXT.goal.es })
    expect(
      show({ isOpen: true, hasExtra: true, share: 25 }, 'en').goal,
    ).toMatchObject({ reached: true, text: spec.finding.en })
  })
})

describe.each(LOCALES)('every text in %s', (locale) => {
  it('has no empty slot in any state', () => {
    for (const share of SHARES)
      for (const isOpen of [false, true])
        for (const hasExtra of [false, true]) {
          const view = show({ share, isOpen, hasExtra }, locale)
          const all = JSON.stringify(view)
          expect(all).not.toMatch(/\{\w+\}|undefined|NaN/)
        }
  })

  it('says in the pictures what they show', () => {
    expect(show({}, locale).pictures.training).toMatch(/180.*20/)
    expect(show({}, locale).pictures.crowd).toContain('89')
    const { crowd } = show({ isOpen: true }, locale).pictures
    expect(crowd).toContain(`93`)
    expect(crowd).toContain(TEXT.reaches[locale])
    expect(crowd).toContain(TEXT.misses[locale])
  })
})

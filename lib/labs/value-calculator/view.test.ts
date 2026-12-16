import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { MonthState } from '@/lib/labs/value-calculator/types'
import { answerShare, startMonth } from '@/lib/labs/value-calculator/utils'
import { viewMonth } from '@/lib/labs/value-calculator/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('value-calculator', 'genai-for-business')
const start = startMonth(spec)
const see = (change: Partial<MonthState>, locale: 'es' | 'en' = 'es') =>
  viewMonth(spec, { ...start, ...change }, locale)

describe('the table', () => {
  it('has what each part costs and marks the cheapest', () => {
    const { rows, best, names } = see({}).board
    expect(rows.map(({ name, values }) => [name, ...values])).toEqual([
      ['Una profesora', '3,600', '1,440', '720'],
      ['Cuota fija', '0', '400', '400'],
      ['Intentos', '0', '12', '60'],
      ['Total al mes', '3,600', '1,852', '1,180'],
      ['Por caso', '3.00', '1.54', '0.98'],
    ])
    expect(names[best]?.name).toBe('Modelo B')
    expect(see({ solved: 61 }).board.best).toBe(1)
    expect(see({ solved: 62 }).board.best).toBe(2)
  })

  it('leaves out a fixed part nobody has', () => {
    const options = spec.options.map((option) => ({
      ...option,
      monthly: undefined,
    }))
    const { rows } = viewMonth({ ...spec, options }, start, 'en').board
    expect(rows.map(({ id }) => id)).not.toContain('fixed')
  })
})

describe('the reading', () => {
  it('says which option is the cheapest and what misleads', () => {
    expect(see({}).reading).toBe(
      'La opción más barata es «Modelo B»: 1,180 dólares al mes, 0.98 dólares por caso. De ese total, 720 dólares son de los casos que termina una profesora. Modelo A cobra menos por intento, pero cuesta más al mes porque deja 480 preguntas sin resolver.',
    )
    expect(see({}, 'en').reading).toBe(
      'The cheapest option is “Model B”: $1,180 a month, $0.98 a case. Of that total, $720 is for cases finished by a teacher. Model A charges less for each attempt but costs more a month, because it leaves 480 questions unsolved.',
    )
  })

  it('follows the slider moved last', () => {
    expect(see({ solved: 40, moved: 'solved' }).reading).toBe(
      'Con el 40%, Modelo B deja 720 preguntas para una profesora y cuesta 2,620 dólares al mes, 1,440 dólares más que con el 80%. La más barata es «Modelo A», con 1,852 dólares.',
    )
    expect(see({ solved: 100, moved: 'solved' }, 'en').reading).toBe(
      'At 100%, Model B leaves no questions for a teacher and costs $460 a month, $720 less than at 80%. It is the cheapest.',
    )
    expect(see({ solved: 70, moved: 'solved' }).reading).toContain(
      'cuesta 1,540 dólares al mes, 360 dólares más que con el 80%.',
    )
    expect(see({ moved: 'solved' }).reading).toContain(
      'cuesta 1,180 dólares al mes. Es la más barata.',
    )
    expect(see({ attemptCents: 10, moved: 'attemptCents' }).reading).toBe(
      'Cada intento de Modelo B pasó de 0.05 dólares a 0.10 dólares, y su costo mensual subió 60 dólares. Un punto más de casos resueltos lo baja 36 dólares. La más barata es «Modelo B», con 1,240 dólares.',
    )
    expect(see({ attemptCents: 0, moved: 'attemptCents' }, 'en').reading).toBe(
      'Each attempt by Model B went from $0.05 to $0, and its monthly cost went down by $60. One more point of solved cases brings it down by another $36. The cheapest is “Model B”, at $1,120.',
    )
    expect(see({ cases: 3000, moved: 'cases' }).reading).toBe(
      'La opción más barata es «Modelo B»: 2,350 dólares al mes, 0.78 dólares por caso. Con 3,000 preguntas al mes, la cuota fija de Modelo B añade 0.13 dólares a cada caso. La puesta en marcha de Modelo B se recupera en 1 mes.',
    )
    expect(see({ personCents: 600, moved: 'personCents' }, 'en').reading).toBe(
      'The cheapest option is “Model B”: $1,900 a month, $1.58 a case. Of that total, $1,440 is for cases finished by a teacher. The setup of Model B pays for itself in 2 months.',
    )
  })

  it('does not offer one more point when everything is solved', () => {
    const all = { solved: 100, attemptCents: 10 }
    expect(see({ ...all, moved: 'attemptCents' }).reading).toBe(
      'Cada intento de Modelo B pasó de 0.05 dólares a 0.10 dólares, y su costo mensual subió 60 dólares. La más barata es «Modelo B», con 520 dólares.',
    )
    expect(see({ ...all, moved: 'personCents' }).reading).toContain(
      'No queda ningún caso para una profesora.',
    )
  })

  it('compares totals the reader can see, in whole dollars', () => {
    // 70 × 1.25 = 87.5 and 40 × 1.25 = 50, plus the same fee and attempts.
    const odd = { cases: 200, personCents: 125, solved: 65 }
    expect(see({ ...odd, moved: 'solved' }).reading).toContain(
      'cuesta 498 dólares al mes, 38 dólares más que con el 80%.',
    )
  })

  it('has no payback for the option without setup', () => {
    const poor = { cases: 200, personCents: 100, attemptCents: 50 }
    const best =
      'La opción más barata es «Como hoy»: 200 dólares al mes, 1 dólar por caso.'
    expect(see({ ...poor, moved: 'personCents' }).reading).toBe(
      `${best} Todos los casos los termina una profesora.`,
    )
    expect(see({ ...poor, moved: 'cases' }).reading).toBe(
      `${best} Con 200 preguntas al mes, la cuota fija de Modelo B añade 2 dólares a cada caso.`,
    )
  })

  it('explains a wrong answer without giving the right one', () => {
    const answer = (change: Partial<MonthState>) =>
      viewMonth(spec, answerShare({ ...start, ...change }, spec), 'es').reading
    expect(answer({})).toBe(
      'Con el 80%, Modelo B ya es la más barata, y con el 79% también. Busque el primer punto en el que gana.',
    )
    expect(answer({ solved: 61 })).toBe(
      'Con el 61%, la más barata es «Modelo A». Busque el primer punto en el que gana Modelo B.',
    )
    expect(answer({ solved: 61, cases: 1000, personCents: 400 })).toMatch(
      /^Con el 61%, Modelo B y Modelo A cuestan lo mismo\./,
    )
    const poor = { cases: 200, personCents: 100, attemptCents: 50 }
    expect(answer(poor)).toBe(see(poor).goal.hint)
    expect(answer(poor)).toContain('nunca es la opción más barata')
  })

  it('says beside the button which way to go after a wrong answer', () => {
    const hint = (change: Partial<MonthState>, locale: 'es' | 'en') =>
      viewMonth(spec, answerShare({ ...start, ...change }, spec), locale).goal
        .hint
    expect(hint({}, 'es')).toBe(
      'No es el 80%: Modelo B gana desde antes. Baje «Modelo B resuelve» y responda otra vez.',
    )
    expect(hint({ solved: 63 }, 'en')).toMatch(/^It’s not 63%: .* Lower /)
    expect(hint({ solved: 61 }, 'en')).toBe(
      'It’s not 61%: Model B doesn’t win there yet. Raise “Model B solves” and answer again.',
    )
    // Both models cost the same there.
    const tie = { solved: 61, cases: 1000, personCents: 400 }
    expect(hint(tie, 'es')).toMatch(/^No es el 61%: .* Suba /)
  })
})

describe('the payback', () => {
  it('puts the flag on its month, when the strip has it', () => {
    expect(
      see({}).payback?.rows.map(({ name, setup, time, flag }) => [
        name,
        setup,
        time,
        flag,
      ]),
    ).toEqual([
      ['Modelo A', '6,000 dólares', '4 meses', 4],
      ['Modelo B', '6,000 dólares', '3 meses', 3],
    ])
    // With few questions, one model saves nothing and the other very little.
    expect(
      see({ cases: 200 }, 'en').payback?.rows.map(({ time, flag }) => [
        time,
        flag,
      ]),
    ).toEqual([
      ['never', null],
      ['86 months', null],
    ])
  })

  it('is left out when no option has a setup', () => {
    const options = spec.options.map((option) => ({
      ...option,
      setup: undefined,
    }))
    expect(viewMonth({ ...spec, options }, start, 'es').payback).toBeNull()
  })
})

describe('what is on screen', () => {
  it.each(LOCALES)('has no empty slot: %s', (locale) => {
    for (const solved of [0, 50, 100])
      for (const moved of [
        null,
        'solved',
        'attemptCents',
        'personCents',
        'cases',
      ] as const)
        for (const isWrong of [false, true])
          expect(
            JSON.stringify(
              see({ solved, moved, isWrong, attemptCents: 20 }, locale),
            ),
          ).not.toMatch(/\{\w+\}|undefined|NaN/)
  })

  it('describes the drawing as it is now', () => {
    expect(see({ solved: 62 }, 'en').board.picture).toBe(
      '1,200 questions a month with each option. As today: a teacher finishes 1,200, at $3 a case. Model A: it solves 60% and leaves 480 for a teacher; the average is $1.54 a case. Model B: it solves 62% and leaves 456 for a teacher; the average is $1.52 a case. The cheapest is “Model B”.',
    )
  })
})

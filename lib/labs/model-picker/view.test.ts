import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { PickerState, Switchable } from '@/lib/labs/model-picker/types'
import {
  answerJob,
  askQuality,
  chooseCandidate,
  chooseJob,
  startPicker,
  switchCache,
  toggleNeed,
} from '@/lib/labs/model-picker/utils'
import { viewPicker } from '@/lib/labs/model-picker/view'
import { labSample } from '@/lib/testing/lab-sample'

const cars = labSample('model-picker', 'choosing-a-model')
const toys = labSample('model-picker', 'legal-risks-and-model-choice')

const has = (feature: string): Switchable => ({ kind: 'feature', feature })

const ask = (
  state: PickerState,
  needs: readonly Switchable[],
  quality = 0,
): PickerState => askQuality(needs.reduce(toggleNeed, state), quality)

const job = (id: string) => chooseJob(startPicker(cars), id)

const answer = (state: PickerState, id: string, spec = cars) =>
  answerJob(spec, chooseCandidate(state, id))

const row = (state: PickerState, id: string, spec = cars) => {
  const found = viewPicker(spec, state, 'en').rows.find(
    (each) => each.id === id,
  )
  if (!found) throw new Error(`No row called ${id}`)
  return found
}

const read = (state: PickerState, spec = cars) =>
  LOCALES.map((locale) => viewPicker(spec, state, locale).reading)

describe('the start of each job', () => {
  it.each(LOCALES)('asks for nothing and gives nothing away: %s', (locale) => {
    for (const spec of [cars, toys])
      for (const { id } of spec.jobs) {
        const state = chooseJob(startPicker(spec), id)
        const view = viewPicker(spec, state, locale)
        expect(view.needs.some(({ isOn }) => isOn)).toBe(false)
        expect(view.rows.some(({ isOut }) => isOut)).toBe(false)
        expect(view.rows.map(({ note }) => note)).toEqual(
          spec.candidates.map(() => null),
        )
        expect(view).toMatchObject({
          choice: null,
          canAnswer: false,
          next: null,
          above: spec.candidates.length,
          goal: { reached: false },
        })
        expect(JSON.stringify(view)).not.toMatch(/undefined|NaN|\{\w+\}/)
      }
  })

  it('offers each job only the limits it has', () => {
    const limits = cars.jobs.map(({ id }) =>
      viewPicker(cars, job(id), 'en')
        .needs.filter(({ need }) => need.kind !== 'feature')
        .map(({ label }) => label),
    )
    expect(limits).toEqual([
      ['Answers in time'],
      [],
      [],
      ['The whole text fits'],
    ])
  })
})

describe('the rows', () => {
  it('say why each one is out, in its own numbers', () => {
    const chat = ask(job('chat'), [has('portuguese'), { kind: 'seconds' }], 80)
    expect(
      viewPicker(cars, chat, 'es').rows.map(({ name, note }) => [name, note]),
    ).toEqual([
      ['Cóndor', 'Tarda 2.8 segundos en empezar'],
      ['Vicuña', null],
      ['Puma', 'No responde en portugués'],
      ['Colibrí', 'No llega a la calidad mínima'],
    ])
    const contract = ask(job('contract'), [{ kind: 'context' }])
    expect(row(contract, 'colibri').note).toBe('Only 128,000 tokens fit')
    expect(row(contract, 'vicuna').note).toBeNull()
  })

  it('put the line between those that reach the minimum and the rest', () => {
    const above = [0, 86, 87, 94, 95].map(
      (quality) =>
        viewPicker(cars, askQuality(job('chat'), quality), 'en').above,
    )
    expect(above).toEqual([4, 3, 2, 1, 0])
  })

  it('keep one scale when the cache makes the bars shorter', () => {
    const chat = job('chat')
    expect(row(chat, 'vicuna')).toMatchObject({ share: 0.2, month: '$60' })
    const cached = switchCache(chat, true)
    expect(row(cached, 'vicuna').month).toBe('$34.08')
    expect(row(cached, 'vicuna').share).toBeCloseTo(34.08 / 300, 6)
    expect(row(cached, 'colibri')).toEqual(row(chat, 'colibri'))
  })

  it('say what an answer is worth', () => {
    const photos = job('photos')
    expect(row(answer(photos, 'vicuna'), 'vicuna')).toMatchObject({
      verdict: 'right',
      isOut: false,
      note: 'Fits the job at the lowest cost',
    })
    expect(row(answer(photos, 'condor'), 'condor')).toMatchObject({
      verdict: 'wrong',
      isOut: false,
      note: 'Another fits the job for less',
    })
    expect(row(answer(photos, 'colibri'), 'colibri')).toMatchObject({
      verdict: 'wrong',
      isOut: true,
      note: 'Does not read photos',
    })
    // A wrong answer explains itself and nobody else.
    expect(row(answer(photos, 'colibri'), 'puma').isOut).toBe(false)
  })

  it('never leave the right answer out, even if too much was asked', () => {
    const chat = answer(ask(job('chat'), [], 90), 'colibri')
    expect(row(chat, 'colibri')).toMatchObject({
      verdict: 'right',
      isOut: false,
    })
    expect(row(chat, 'vicuna').isOut).toBe(true)
    expect(read(chat)[1]).toContain('was out because you asked for more')
  })
})

describe('the reading', () => {
  it('opens with the range and does not point at the shortest bar', () => {
    expect(read(job('chat'))).toEqual([
      'Usted todavía no ha pedido nada, así que quedan los 4 modelos. Cuestan entre 4.60 y 300 dólares al mes.',
      'You have not asked for anything yet, so all 4 models are left. They cost between $4.60 and $300 a month.',
    ])
    expect(read(startPicker(toys), toys)).toEqual([
      'Usted todavía no ha pedido nada, así que quedan los 5 modelos. Gastan entre 60 y 1,600 unidades al mes.',
      'You have not asked for anything yet, so all 5 models are left. They use between 60 and 1,600 units a month.',
    ])
  })

  it('does not call the contract a month of work', () => {
    const headings = cars.jobs.map(
      ({ id }) => viewPicker(cars, job(id), 'es').heading,
    )
    expect(headings).toEqual([
      'Costo al mes',
      'Costo al mes',
      'Costo al mes',
      'Costo',
    ])
    expect(read(job('contract'))).toEqual([
      expect.stringMatching(/ Cuestan entre 0\.01 y 0\.77 dólares\.$/),
      expect.stringMatching(/ They cost between \$0\.01 and \$0\.77\.$/),
    ])
  })

  it('names who is left', () => {
    const chat = job('chat')
    expect(read(ask(chat, [has('english')]))).toEqual([
      'Los 4 modelos cumplen lo que usted ha pedido hasta ahora.',
      'All 4 models meet what you have asked for so far.',
    ])
    expect(read(ask(chat, [has('portuguese')]))).toEqual([
      'Quedan 3 de 4: Cóndor, Vicuña y Colibrí.',
      '3 of 4 are left: Cóndor, Vicuña and Colibrí.',
    ])
    const strict = ask(chat, [has('portuguese'), { kind: 'seconds' }], 85)
    expect(read(strict)).toEqual([
      'Queda 1 de 4: Vicuña.',
      '1 of 4 is left: Vicuña.',
    ])
  })

  it('keeps apart the names that have a comma', () => {
    const state = ask(startPicker(toys), [has('commercial')], 90)
    expect(read(state, toys)).toEqual([
      'Quedan 3 de 5: Gigante; Pequeño, ajustado; Mediano.',
      '3 of 5 are left: Giant; Small, tuned; Medium.',
    ])
  })

  it('says what to check when nobody is left', () => {
    expect(read(askQuality(job('chat'), 95))[0]).toContain(
      'Revise si la calidad mínima es más alta',
    )
    // In the lessons, someone always has every yes-or-no need.
    const blind = cars.candidates.map((item) => ({ ...item, has: [] }))
    const spec = { ...cars, candidates: blind }
    expect(read(ask(job('chat'), [has('photos')]), spec)).toEqual([
      'Ningún modelo cumple todo lo que usted pidió. Revise si activó algo que el trabajo no pide.',
      'No model meets everything you asked for. Check whether you turned on something the job does not ask for.',
    ])
  })

  it('leaves only the giant when the toys ask for a 94', () => {
    const state = ask(startPicker(toys), [has('commercial')], 94)
    const left = viewPicker(toys, state, 'es').rows.filter((one) => !one.isOut)
    expect(left.map(({ name, month }) => [name, month])).toEqual([
      ['Gigante', '1,600 unidades'],
    ])
  })

  it('gives the saving of the cache in the chat', () => {
    const chat = ask(job('chat'), [has('portuguese'), { kind: 'seconds' }], 75)
    expect(read(switchCache(chat, true))).toEqual([
      'Quedan 2 de 4: Vicuña y Colibrí. Con caché, Vicuña baja de 60 a 34.08 dólares al mes. Si una barra no cambió, ese modelo no admite la caché.',
      '2 of 4 are left: Vicuña and Colibrí. With the cache, Vicuña goes from $60 to $34.08 a month. If a bar did not change, that model does not support caching.',
    ])
    // With a price for the cache in every model, every bar gets shorter.
    const candidates = cars.candidates.filter(({ id }) => id !== 'colibri')
    const all = switchCache(job('chat'), true)
    expect(read(all, { ...cars, candidates })[1]).toMatch(
      /\$170\.40 a month\.$/,
    )
  })

  it('names the need behind a wrong answer, and the control left off', () => {
    const photos = job('photos')
    expect(read(answer(photos, 'colibri'))).toEqual([
      'Eligió Colibrí. Cuesta menos, pero no sirve para este trabajo: no lee fotos. Falta activar «Lee fotos».',
      'You chose Colibrí. It is cheaper, but it does not fit this job. Reason: does not read photos. You have not turned on “Reads photos” yet.',
    ])
    const asked = ask(photos, [has('photos')])
    expect(read(answer(asked, 'colibri'))[0]).not.toContain('Falta')
    const contract = answer(job('contract'), 'vicuna')
    expect(read(contract)[0]).toContain(
      'El trabajo pide 92 y usted tiene el mínimo en 0.',
    )
    // Dearer than the right one, so the sentence does not say it costs less.
    expect(read(answer(job('chat'), 'condor'))[1]).toBe(
      'You chose Cóndor. It does not fit this job. Reason: takes 2.8 seconds to start. You have not turned on “Answers in time” yet.',
    )
  })

  it('does not say which one wins when another costs less', () => {
    const reading = read(answer(job('photos'), 'condor'))[0]
    expect(reading).toContain('hay otro que también cumple y cuesta menos')
    expect(reading).not.toContain('Vicuña')
    const strict = askQuality(job('photos'), 94)
    expect(read(answer(strict, 'condor'))[0]).toContain(
      'Ese otro aparece fuera',
    )
    const giant = answer(startPicker(toys), 'giant', toys)
    expect(read(giant, toys)[0]).toContain('gasta menos')
  })

  it('explains a right answer, and that something was left off', () => {
    const why = cars.jobs[1]?.why.es ?? ''
    expect(read(answer(job('reviews'), 'colibri'))[0]).toBe(
      `${why} Le faltó pedir algo que el trabajo necesita. Las filas muestran ahora quién más queda fuera y por qué.`,
    )
    const asked = ask(job('reviews'), [has('portuguese')])
    expect(read(answer(asked, 'colibri'))[0]).toBe(why)
  })

  it('says it was right before why, when it looked out', () => {
    const state = ask(startPicker(toys), [has('commercial')], 94)
    expect(read(answer(state, 'specialist', toys), toys)).toEqual([
      `Acertó. Ese modelo aparecía fuera porque usted pidió más de lo que el trabajo necesita. ${toys.jobs[0]?.why.es}`,
      `You are right. That model was out because you asked for more than the job needs. ${toys.jobs[0]?.why.en}`,
    ])
  })
})

describe('the challenge', () => {
  it('ends with the finding of the lesson and a way to start over', () => {
    const picks = [
      ['chat', 'colibri'],
      ['reviews', 'colibri'],
      ['photos', 'vicuna'],
      ['contract', 'condor'],
    ] as const
    const state = picks.reduce(
      (now, [id, choice]) => answer(chooseJob(now, id), choice),
      startPicker(cars),
    )
    const view = viewPicker(cars, state, 'es')
    expect(view.goal).toEqual({ reached: true, text: cars.finding.es })
    expect(view.next).toEqual({ jobId: null, label: 'Empezar de nuevo' })
    expect(view.cases.every(({ isDone }) => isDone)).toBe(true)
  })

  it('speaks of one job when there is only one', () => {
    const { goal } = viewPicker(toys, startPicker(toys), 'en')
    expect(goal.text).toBe('Choose the right model for this job.')
  })
})

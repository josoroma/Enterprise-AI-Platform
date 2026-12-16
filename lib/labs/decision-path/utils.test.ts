import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { PathState, Spec } from '@/lib/labs/decision-path/types'
import {
  answerQuestion,
  chooseCase,
  describePicture,
  describeReading,
  goBack,
  isSolved,
  listDuties,
  nextUnsolved,
  startPath,
  viewDuties,
  viewPrompt,
  walk,
} from '@/lib/labs/decision-path/utils'
import { labSample } from '@/lib/testing/lab-sample'

const LESSONS = [
  'when-to-use-ai',
  'aws-genai-services',
  'customization-tradeoffs',
  'compliance-on-aws',
] as const

const samples = LESSONS.map((lesson) => ({
  lesson,
  spec: labSample('decision-path', lesson),
}))

const water = labSample('decision-path', 'when-to-use-ai')
const scopes = labSample('decision-path', 'compliance-on-aws')

const pathOf = (spec: Spec, id: string) =>
  spec.cases.find((item) => item.id === id)?.path ?? []

/** Takes a case to its end. */
const solve = (spec: Spec, state: PathState, id: string): PathState =>
  pathOf(spec, id).reduce(
    (now, { answer }) => answerQuestion(spec, now, answer),
    chooseCase(state, id),
  )

const solveAll = (spec: Spec): PathState =>
  spec.cases.reduce((state, { id }) => solve(spec, state, id), startPath(spec))

describe.each(samples)('the cases of $lesson', ({ spec }) => {
  it('reach an end by their path, and not before', () => {
    for (const item of spec.cases) {
      expect(walk(spec, item, 0).open?.id).toBe(spec.questions[0]?.id)
      item.path.forEach(({ question }, steps) => {
        const at = walk(spec, item, steps)
        expect(at.open?.id).toBe(question)
        expect(at.end).toBeNull()
      })
      const last = walk(spec, item, item.path.length)
      expect(last.open).toBeNull()
      expect(spec.ends).toContain(last.end)
    }
  })

  it('meet the challenge together, and not at the start', () => {
    expect(isSolved(spec, startPath(spec))).toBe(false)
    const [last] = spec.cases.slice(-1)
    const almost = spec.cases
      .slice(0, -1)
      .reduce((state, { id }) => solve(spec, state, id), startPath(spec))
    expect(isSolved(spec, almost)).toBe(false)
    expect(isSolved(spec, solve(spec, almost, last?.id ?? ''))).toBe(true)
  })

  it('do not move with a wrong answer, and say why', () => {
    for (const { id, path } of spec.cases)
      path.forEach(({ question, answer, why }, steps) => {
        const before = path
          .slice(0, steps)
          .reduce(
            (state, step) => answerQuestion(spec, state, step.answer),
            chooseCase(startPath(spec), id),
          )
        const wrong = spec.questions
          .find((item) => item.id === question)
          ?.answers.find((item) => item.id !== answer)
        const after = answerQuestion(spec, before, wrong?.id ?? '')
        expect(after.steps).toEqual(before.steps)
        expect(after.missed).toEqual([wrong?.id])
        for (const locale of LOCALES) {
          const reading = describeReading(spec, after, locale)
          expect(reading).toContain(why[locale])
          expect(reading).toContain(wrong?.label[locale])
          expect(viewPrompt(spec, before, locale).reason).toBeNull()
          expect(viewPrompt(spec, after, locale).reason).toBe(why[locale])
        }
      })
  })

  it('give reasons that do not name the right answer', () => {
    for (const { path } of spec.cases)
      for (const { question, answer, why } of path) {
        const right = spec.questions
          .find(({ id }) => id === question)
          ?.answers.find(({ id }) => id === answer)
        for (const locale of LOCALES) {
          const label = right?.label[locale].toLowerCase() ?? ''
          const reason = why[locale].toLowerCase()
          if (label.length > 3) expect(reason).not.toContain(label)
          else expect(reason).not.toMatch(new RegExp(`^${label}[,.]`))
        }
      }
  })
})

describe('the requests to the water company', () => {
  it('end in five places, after one to five questions', () => {
    const ends = water.cases.map((item) => {
      const { passed, end } = walk(water, item, item.path.length)
      return [item.id, passed.length, end?.id]
    })
    expect(ends).toEqual([
      ['bill', 1, 'program'],
      ['leak', 5, 'classification'],
      ['letters', 4, 'foundation'],
      ['valve', 2, 'not-yet'],
      ['twelve-photos', 3, 'not-worth-it'],
    ])
  })

  it('say at each step which ends are still possible', () => {
    const start = startPath(water)
    expect(describeReading(water, start, 'en')).toBe(
      'The case is at question 1 and can still reach any of the 7 ends.',
    )
    const leak = answerQuestion(water, chooseCase(start, 'leak'), 'no')
    expect(describeReading(water, leak, 'en')).toBe(
      'A high reading can be a pool too. The case is now at question 2, with 6 possible ends.',
    )
    expect(describeReading(water, solve(water, start, 'bill'), 'es')).toBe(
      'La tabla ya dice cuánto cobrar en cada caso. El caso termina en «Programa común». Siempre da lo mismo con los mismos datos, y cuesta menos.',
    )
  })
})

describe('the answers of a reader', () => {
  it('keep every one the case ruled out until it moves', () => {
    const last = pathOf(water, 'leak')
      .slice(0, -1)
      .reduce(
        (state, { answer }) => answerQuestion(water, state, answer),
        chooseCase(startPath(water), 'leak'),
      )
    const twice = ['number', 'groups', 'number'].reduce(
      (state, id) => answerQuestion(water, state, id),
      last,
    )
    expect(twice.missed).toEqual(['number', 'groups'])
    const { answers } = viewPrompt(water, twice, 'en')
    expect(describeReading(water, twice, 'en')).toBe(
      'The answer “Groups with no name yet” doesn’t fit this case. Leak or no leak.',
    )
    expect(answers.filter(({ isMissed }) => !isMissed)).toHaveLength(1)
    const right = answerQuestion(water, twice, 'category')
    expect(right.missed).toEqual([])
    expect(right.solved).toEqual(['leak'])
  })

  it('wait while the reader looks at another case', () => {
    const halfway = answerQuestion(
      water,
      chooseCase(startPath(water), 'leak'),
      'no',
    )
    const back = chooseCase(chooseCase(halfway, 'bill'), 'leak')
    expect(viewPrompt(water, back, 'en').number).toBe(2)
  })

  it('lead to an end with its name and what it took', () => {
    const solved = solve(water, startPath(water), 'valve')
    expect(viewPrompt(water, solved, 'es')).toMatchObject({
      number: null,
      text: 'Todavía no: primero, reunir ejemplos',
      detail: 'Preguntas respondidas: 2 de 5.',
    })
    expect(viewPrompt(water, goBack(solved), 'es').detail).toBeNull()
  })

  it('go back one at a time, and the case stays solved', () => {
    const solved = solve(water, startPath(water), 'valve')
    expect(answerQuestion(water, solved, 'yes')).toBe(solved)
    const back = goBack(solved)
    expect(viewPrompt(water, back, 'en').number).toBe(2)
    expect(back.solved).toEqual(['valve'])
    const start = goBack(goBack(back))
    expect(viewPrompt(water, start, 'en')).toMatchObject({
      number: 1,
      canGoBack: false,
    })
    expect(solve(water, back, 'bill').solved).toEqual(['valve', 'bill'])
  })

  it('lead to the next case without an end, around the list', () => {
    const start = startPath(water)
    expect(nextUnsolved(water, start)).toBe('leak')
    const some = ['leak', 'letters', 'twelve-photos'].reduce(
      (state, id) => solve(water, state, id),
      start,
    )
    expect(nextUnsolved(water, some)).toBe('bill')
    expect(nextUnsolved(water, solveAll(water))).toBeNull()
  })
})

describe('duties that pile up', () => {
  const at = (id: string) => listDuties(scopes, id, 'en')

  it('are four in scope 4, in order', () => {
    const { ends } = scopes
    expect(at('scope-4').map(({ note }) => note)).toEqual(
      ends.slice(0, 4).map(({ note }) => note.en),
    )
    expect(at('scope-4').map(({ isNew }) => isNew)).toEqual([
      false,
      false,
      false,
      true,
    ])
  })

  it('are one in scope 1, for who decides and for the employees', () => {
    expect(at('scope-1').map(({ note }) => note)).toEqual([
      'Decide which data may go in and tell the employees.',
    ])
    const solved = solve(scopes, startPath(scopes), 'translate')
    expect(describeReading(scopes, solved, 'en')).not.toContain('one more duty')
  })

  it('wait for the end, and are only for lessons that ask for them', () => {
    const start = startPath(scopes)
    expect(viewDuties(scopes, start, 'en')).toEqual([])
    const tuned = solve(scopes, start, 'tuned')
    expect(viewDuties(scopes, tuned, 'en')).toHaveLength(4)
    expect(describeReading(scopes, tuned, 'en')).toContain(
      'where one more duty makes 4 so far',
    )
    const bill = solve(water, startPath(water), 'bill')
    expect(viewDuties(water, bill, 'en')).toEqual([])
  })
})

describe('the drawing in words', () => {
  it('says the path, the open question and what was ruled out', () => {
    const start = chooseCase(startPath(water), 'leak')
    const missed = answerQuestion(
      water,
      answerQuestion(water, start, 'no'),
      'no',
    )
    expect(describePicture(water, missed, 'es')).toBe(
      'Árbol de 5 preguntas que lleva a 7 finales. Camino del caso: pregunta 1, «No». Está abierta la pregunta 2, con estas respuestas: «Sí», «No». Respuestas descartadas: «No».',
    )
  })

  it('counts the solved cases at each end', () => {
    expect(describePicture(water, solveAll(water), 'en')).toBe(
      'A tree of 5 questions that leads to 7 ends. The case’s path: question 1, “No”; question 2, “Yes”; question 3, “No”. The case reached “Not worth it: let a person keep doing it”. Cases solved at each end: “Ordinary program”, 1; “Not yet: gather examples first”, 1; “Not worth it: let a person keep doing it”, 1; “Foundation model, with review”, 1; “A model that picks a category”, 1.',
    )
  })
})

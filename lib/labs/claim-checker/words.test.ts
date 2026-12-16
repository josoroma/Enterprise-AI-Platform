import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { VERDICTS } from '@/lib/labs/claim-checker/constants'
import type { CheckerState, Edit } from '@/lib/labs/claim-checker/types'
import {
  chooseClaim,
  choosePassage,
  chooseVerdict,
  editClaim,
  moveThreshold,
  openScores,
  startChecker,
  switchSource,
} from '@/lib/labs/claim-checker/utils'
import {
  describeBars,
  describeGoal,
  describePrompt,
  describeReading,
  describeState,
  describeTask,
  describeThreads,
} from '@/lib/labs/claim-checker/words'
import { labSample } from '@/lib/testing/lab-sample'

const trip = labSample('claim-checker', 'strengths-and-limits')
const bus = labSample('claim-checker', 'ai-threats-and-grounding')

const edited = (changes: Record<string, Edit>): CheckerState =>
  Object.entries(changes).reduce(
    (state, [id, change]) => editClaim(bus, chooseClaim(state, id), change),
    openScores(bus, startChecker(bus)),
  )

const read = (spec: typeof trip, state: CheckerState) =>
  LOCALES.map((locale) => describeReading(spec, state, locale))

describe('the reading while a claim is checked', () => {
  const start = startChecker(trip)
  const second = chooseClaim(start, 'c2')
  const lost = chooseClaim(start, 'c4')

  it('starts with what all the claims share', () => {
    expect(read(trip, start)).toEqual([
      'Las 6 afirmaciones suenan igual de seguras. Elija una y busque su nota.',
      'All 6 claims sound equally confident. Choose one and look for its note.',
    ])
  })

  it('explains a right answer with its reason', () => {
    const right = chooseVerdict(trip, lost, 'not-found')
    const why = trip.claims.find(({ id }) => id === 'c4')?.why
    expect(read(trip, right)).toEqual([why?.es, why?.en])
    expect(describePrompt(trip, right, 'en')).toBe('No note says so.')
  })

  it('sends back to the note that settles it', () => {
    const none = chooseVerdict(trip, second, 'not-found')
    const other = choosePassage(
      trip,
      chooseVerdict(trip, second, 'contradicted'),
      'p4',
    )
    for (const state of [none, other]) {
      expect(read(trip, state)).toEqual([
        'Lea otra vez la nota B y compare el dato exacto.',
        'Read note B again and check the exact details.',
      ])
      expect(describePrompt(trip, state, 'es')).toBe(
        'No coincide. Relea la nota B.',
      )
    }
  })

  it('says when the note was the one and the verdict was not', () => {
    const state = choosePassage(
      trip,
      chooseVerdict(trip, second, 'supported'),
      'p2',
    )
    expect(read(trip, state)[1]).toBe(
      'Note B does talk about that. Check the exact details.',
    )
    expect(describePrompt(trip, state, 'es')).toBe(
      'No coincide. Compare el dato.',
    )
  })

  it('helps more on the second try when no note has it', () => {
    const once = choosePassage(
      trip,
      chooseVerdict(trip, lost, 'supported'),
      'p1',
    )
    expect(read(trip, once)).toEqual([
      'Busque en las notas la frase que lo dice.',
      'Look in the notes for the sentence that says so.',
    ])
    expect(describePrompt(trip, once, 'es')).toBe(
      'No coincide. Busque la frase.',
    )
    const twice = choosePassage(trip, once, 'p2')
    expect(read(trip, twice)).toEqual([
      'Ninguna nota dice eso. ¿Alguna lo contradice, o simplemente falta?',
      'No note says that. Does one contradict it, or is it just missing?',
    ])
    expect(describePrompt(trip, twice, 'es')).toBe(
      'No coincide. ¿Será que falta?',
    )
  })

  it('keeps its hint over the buttons to one line of a phone', () => {
    for (const { id } of trip.claims)
      for (const verdict of VERDICTS)
        for (const note of trip.passages) {
          const said = chooseVerdict(trip, chooseClaim(start, id), verdict)
          const state =
            verdict === 'not-found' ? said : choosePassage(trip, said, note.id)
          for (const locale of LOCALES)
            expect(
              describePrompt(trip, state, locale).length,
            ).toBeLessThanOrEqual(32)
        }
  })

  it('asks for the half that is missing', () => {
    const verdict = chooseVerdict(trip, start, 'supported')
    const note = choosePassage(trip, start, 'p3')
    expect(read(trip, verdict)[1]).toBe('Now say which note supports it.')
    expect(describePrompt(trip, verdict, 'en')).toBe('Which note supports it?')
    expect(read(trip, note)[1]).toBe(
      'Now say whether note C supports it or contradicts it.',
    )
    expect(describePrompt(trip, note, 'en')).toBe('What does note C say?')
  })
})

describe('the reading with scores', () => {
  it('gives both scores, the threshold and what the claim does', () => {
    expect(read(bus, edited({}))).toEqual([
      'Fundamento 0.60 y relevancia 0.80. Con un umbral de 0.70, la respuesta no se envía. La afirmación 2 baja el fundamento: la nota A la contradice.',
      'Grounding 0.60 and relevance 0.80. With a threshold of 0.70, the answer is not sent. Claim 2 lowers grounding: note A contradicts it.',
    ])
    expect(read(bus, moveThreshold(edited({}), 60))[1]).toContain(
      'With a threshold of 0.60, the answer is sent.',
    )
  })

  it('says that a true claim can lower relevance', () => {
    const state = chooseClaim(edited({}), 'suitcase')
    expect(read(bus, state)[0]).toContain(
      'La afirmación 5 es cierta y baja la relevancia: nadie preguntó por eso.',
    )
    expect(describePrompt(bus, state, 'es')).toBe(
      'Cierta, y nadie preguntó por eso.',
    )
  })

  it('has nothing to measure when nothing is left', () => {
    const none = edited(
      Object.fromEntries(bus.claims.map(({ id }) => [id, 'remove' as const])),
    )
    expect(read(bus, none)).toEqual([
      'No queda ninguna afirmación, así que no hay nada que medir ni que enviar.',
      'No claim is left, so there is nothing to measure or send.',
    ])
    expect(describeBars(bus, none, 'en')).toContain(
      'Grounding: no score. Claims counted: none. Claims not counted: none.',
    )
  })

  it('explains the old source, which the scores do not see', () => {
    const old = switchSource(edited({}))
    expect(read(bus, old)[1]).toBe(
      `Grounding 1.00 and relevance 1.00. With a threshold of 0.70, the answer is sent. ${bus.scores?.outdated.why.en}`,
    )
    expect(describeTask(bus, old, 'es')).toBe(
      'Una edición vieja tomó el lugar de la nota A, y la respuesta la repite. Mire los puntajes.',
    )
    expect(describePrompt(bus, old, 'en')).toBe(
      'Supported by note A, which is out of date.',
    )
  })
})

describe('the goal', () => {
  it('asks for the claims, or for both scores', () => {
    expect(describeGoal(trip, startChecker(trip), 'es')).toEqual({
      reached: false,
      text: 'Revise las 6 afirmaciones.',
    })
    expect(describeGoal(bus, startChecker(bus), 'en')).toEqual({
      reached: false,
      text: 'Get 0.90 or more on both scores.',
      hint: 'The scores appear after you check the 5 claims.',
    })
  })

  it('ends on the finding once the source changes', () => {
    const met = edited({
      'one-day': 'remove',
      free: 'remove',
      suitcase: 'remove',
    })
    expect(describeGoal(bus, met, 'en').text).toMatch(/change the source\.$/)
    expect(describeGoal(bus, switchSource(met), 'en')).toEqual({
      reached: true,
      text: bus.finding.en,
    })
    // Back at the current source, there is nothing left to try.
    const back = switchSource(switchSource(met))
    expect(describeGoal(bus, back, 'en').text).toBe(bus.finding.en)
  })
})

describe('the drawing in words', () => {
  it('tells every thread, and the claims that have none', () => {
    const second = chooseClaim(startChecker(trip), 'c2')
    const state = choosePassage(
      trip,
      chooseVerdict(trip, second, 'contradicted'),
      'p2',
    )
    expect(describeThreads(trip, state, 'en')).toBe(
      'Threads between the claims in the answer and the notes. Claim 2: a thread with a cross to note B, which contradicts it. Claims with no thread: 1, 3, 4, 5, 6.',
    )
  })

  it('tells which claims each score counts', () => {
    expect(describeBars(bus, edited({}), 'es')).toBe(
      'Fundamento: 0.60. Afirmaciones que cuentan: 1, 3, 5. Afirmaciones que no cuentan: 2, 4. Relevancia: 0.80. Afirmaciones que cuentan: 1, 2, 3, 4. Afirmaciones que no cuentan: 5. Líneas del umbral en 0.70 y del reto en 0.90.',
    )
  })

  it('keeps what is off topic to itself until there are scores', () => {
    const suitcase = bus.claims.at(-1)
    if (!suitcase) throw new Error('The sample changed')
    const say = (state: CheckerState) =>
      describeState('supported', suitcase, state, 'en')
    expect(say(startChecker(bus))).toBe('Supported')
    expect(say(edited({}))).toBe('Supported, off topic')
  })
})

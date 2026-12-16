import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { OFF } from '@/lib/labs/constants'
import { everySheet } from '@/lib/labs/error-report/issues'
import type { ErrorReportSpec } from '@/lib/labs/error-report/schema'
import type { Sheet } from '@/lib/labs/error-report/types'
import { ON, startReport } from '@/lib/labs/error-report/utils'
import {
  keepDates,
  readReport,
  tellEnd,
  viewEnd,
  viewGoal,
  viewNote,
  viewRoads,
  viewSheet,
} from '@/lib/labs/error-report/view'
import { labSample } from '@/lib/testing/lab-sample'

const hotels = labSample('error-report', 'tool-errors')
const drought = labSample('error-report', 'error-propagation')

const inCase = (spec: ErrorReportSpec, caseId: string, sheet: Sheet) => ({
  ...startReport(spec),
  caseId,
  sheets: { [caseId]: sheet },
})

const error = (values: Record<string, string>): Sheet => ({
  isFlagged: true,
  isTouched: true,
  values,
})

const read = (caseId: string, values: Record<string, string>, locale: Locale) =>
  readReport(hotels, inCase(hotels, caseId, error(values)), locale)

describe.each(LOCALES)('the texts in %s', (locale) => {
  it('fills every slot, for every result of every case', () => {
    for (const spec of [hotels, drought])
      for (const { id } of spec.cases)
        for (const sheet of everySheet(spec)) {
          const state = inCase(spec, id, sheet)
          const all = [
            readReport(spec, state, locale),
            tellEnd(spec, state, locale),
            viewRoads(spec, state, null, locale).description,
            viewGoal(spec, state, locale).text,
            viewNote(spec, locale),
          ].join(' ')
          expect(all).not.toMatch(/[{}]|undefined|«»|“”| {2}/)
        }
  })

  it('opens with what the tool answers today and marks nothing', () => {
    for (const spec of [hotels, drought]) {
      const sheet = viewSheet(spec, startReport(spec), locale)
      expect(sheet.flag.isOn).toBe(true)
      expect(sheet.flag.mark).toBeNull()
      expect(sheet.fields.every(({ value }) => value === OFF)).toBe(true)
      expect(sheet.fields.every(({ mark }) => mark === null)).toBe(true)
      expect(viewGoal(spec, startReport(spec), locale).reached).toBe(false)
    }
  })
})

describe('readReport', () => {
  it('asks the question the result leaves open', () => {
    expect(read('date', {}, 'en')).toBe(
      '4 roads are open. The result does not answer “What kind of problem is it?”, so the agent takes its usual one.',
    )
    expect(read('date', { category: 'validation' }, 'es')).toBe(
      'Quedan 2 caminos abiertos. El resultado no responde «¿Sirve repetir la misma llamada?», y el agente toma el de costumbre.',
    )
  })

  it('says what a false field claims', () => {
    expect(read('date', { category: 'business' }, 'en')).toBe(
      'errorCategory: business says “A hotel rule does not allow it”, and that is not what happened. That closes the road that fits.',
    )
    expect(read('full', {}, 'en')).toContain('isError: true says that')
  })

  it('says what is missing on the right road', () => {
    const known = { category: 'validation', retryable: 'no' }
    expect(read('date', known, 'en')).toContain('message is missing')
    expect(read('date', { message: ON }, 'en')).toContain(
      '4 roads are still open',
    )
    expect(read('timeout', {}, 'en')).toContain('goes in blind')
    expect(read('timeout', { retryable: 'yes', message: ON }, 'en')).toContain(
      'errorCategory is still missing',
    )
    expect(read('date', { ...known, message: ON }, 'en')).toBe(
      'One road is open, and the result says how to take it.',
    )
  })

  it('names a result that is not an error as each side writes it', () => {
    const off = { ...error({}), isFlagged: false }
    expect(readReport(hotels, inCase(hotels, 'full', off), 'es')).toBe(
      'Sin isError, el resultado cuenta como bueno, y esta vez lo era.',
    )
    expect(readReport(drought, inCase(drought, 'rain', off), 'es')).toBe(
      'Con status: ok, el resultado cuenta como bueno. Nada le dice al coordinador que algo falló.',
    )
  })
})

describe('viewSheet', () => {
  it('marks each field that is there, or only the flag when that is wrong', () => {
    const values = { category: 'business', retryable: 'no', message: ON }
    const marks = (caseId: string) => {
      const sheet = viewSheet(
        hotels,
        inCase(hotels, caseId, error(values)),
        'en',
      )
      return [sheet.flag, ...sheet.fields].map(({ mark }) => mark?.isTrue)
    }
    expect(marks('date')).toEqual([true, false, true, true])
    expect(marks('full')).toEqual([false, undefined, undefined, undefined])
  })

  it('shows only the result when it is not an error', () => {
    const off = { ...error({ category: 'business' }), isFlagged: false }
    const sheet = viewSheet(hotels, inCase(hotels, 'date', off), 'en')
    expect(sheet.fields).toEqual([])
    expect(sheet.plain).toBe('{"rooms": []}')
  })
})

describe('viewRoads', () => {
  it('goes three times down a road that does not help, and once if it does', () => {
    const laps = (caseId: string, values: Record<string, string>) =>
      viewRoads(hotels, inCase(hotels, caseId, error(values)), null, 'en').laps
    expect(laps('date', {})).toBe(3)
    expect(laps('timeout', {})).toBe(3)
    expect(laps('timeout', { message: ON })).toBe(1)
    expect(laps('two-nights', { message: ON })).toBe(1)
  })

  it('hides the end while the result is on its way', () => {
    expect(viewEnd(hotels, startReport(hotels), 0.4, 'en').isArrived).toBe(
      false,
    )
    expect(viewEnd(hotels, startReport(hotels), null, 'en').isArrived).toBe(
      true,
    )
  })
})

it('keeps a date on one line, and leaves other hyphens alone', () => {
  expect(keepDates('AAAA-MM-DD, como 2027-03-07')).toBe(
    'AAAA\u2011MM\u2011DD, como 2027\u201103\u201107',
  )
  expect(keepDates('a two-night minimum')).toBe('a two-night minimum')
})

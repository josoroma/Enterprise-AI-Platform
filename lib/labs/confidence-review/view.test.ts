import { describe, expect, it } from 'vitest'

import type { ConfidenceReviewSpec } from '@/lib/labs/confidence-review/schema'
import type { ReviewState } from '@/lib/labs/confidence-review/types'
import {
  applyThresholds,
  chooseReach,
  chooseSample,
  runReview,
  setThreshold,
  startReview,
} from '@/lib/labs/confidence-review/utils'
import {
  readReview,
  viewMeter,
  viewRows,
} from '@/lib/labs/confidence-review/view'
import { LOCALES } from '@/lib/i18n/constants'
import { labSample } from '@/lib/testing/lab-sample'

const census = labSample('confidence-review', 'human-review')
const customs = labSample('confidence-review', 'data-extraction-case')

const read = (
  spec: ConfidenceReviewSpec,
  state: ReviewState,
  locale: 'es' | 'en' = 'en',
) => readReview(spec, state, runReview(spec, state), locale)

const start = startReview(census)
const looked = chooseSample(start, 'each')
const own = chooseReach(census, looked, 'own')
const solved = setThreshold(setThreshold(own, 'cursive', 95), 'typed', 75)

describe('readReview', () => {
  it.each([
    ['too few checked', start, 'only 3 are from cursive forms'],
    ['what the average hid', looked, '124 fields pass with no review'],
    [
      'the same confidence',
      looked,
      '5 of 5 were right in typed forms and 3 of 6',
    ],
    ['hours for all', setThreshold(looked, 'typed', 95), 'it takes 67.7 hours'],
    [
      'a low threshold',
      setThreshold(own, 'cursive', 85),
      'raise that threshold',
    ],
    ['hours of its own', setThreshold(own, 'cursive', 95), 'Most go to typed'],
    ['a plan that fits', solved, '12.7 of 17 hours'],
    [
      'a week that went well',
      applyThresholds(census, solved),
      '8,732 of 10,000',
    ],
    ['a bad week', applyThresholds(census, start), 'mountain villages'],
    [
      'a bad week',
      applyThresholds(census, start),
      'it had only 3 of that type',
    ],
    [
      'a week with too much to check',
      applyThresholds(census, setThreshold(looked, 'typed', 95)),
      'On Friday about 5,072 fields',
    ],
    [
      'a lucky week',
      applyThresholds(census, chooseSample(solved, 'random')),
      'that was luck',
    ],
  ])('tells %s', (_, state, text) => {
    expect(read(census, state)).toContain(text)
  })

  it('fills every slot in both editions and quotes the names of fields', () => {
    const states = [true, false].flatMap((isUsed) =>
      (['random', 'each'] as const).flatMap((sample) =>
        (['all', 'own'] as const).flatMap((reach) =>
          [60, 80, 95, 100].map((shared): ReviewState => ({
            ...startReview(customs),
            isUsed,
            sample,
            reach,
            shared,
          })),
        ),
      ),
    )
    for (const locale of LOCALES)
      for (const state of states) {
        const run = runReview(customs, state)
        const texts = [
          readReview(customs, state, run, locale),
          ...viewRows(run, state, locale).flatMap((row) => [
            row.text,
            row.verdict,
            row.description,
          ]),
        ]
        for (const text of texts) expect(text).not.toMatch(/[{}]|undefined|NaN/)
      }
    expect(read(customs, startReview(customs), 'es')).toContain(
      'solo 6 son de «Origen (certificados)»',
    )
  })
})

describe('viewMeter', () => {
  it('splits the hours where they run out and cuts what does not fit', () => {
    const fits = viewMeter(census, runReview(census, looked), 'en')
    expect(fits).toMatchObject({ isOver: false, isCut: false })
    expect(fits.parts.map(({ isOver }) => isOver)).toEqual([
      false,
      false,
      false,
    ])
    expect(fits.parts.at(-1)?.to).toBeCloseTo(16.64 / 34)

    const state = setThreshold(looked, 'typed', 95)
    const over = viewMeter(census, runReview(census, state), 'en')
    expect(over).toMatchObject({ isOver: true, isCut: true })
    expect(over.parts.map(({ from, to }) => [from, to])).toEqual([
      [0, 0.5],
      [0.5, 1],
    ])
  })
})

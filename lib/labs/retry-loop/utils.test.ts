import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { CHOICES, FRAMES, ROWS } from '@/lib/labs/retry-loop/constants'
import {
  attemptX,
  paperHeight,
  pieceX,
  placeBlocks,
  rowY,
} from '@/lib/labs/retry-loop/geometry'
import type { Choice } from '@/lib/labs/retry-loop/types'
import {
  choose,
  isSolved,
  rightChoice,
  startRetry,
  viewChoices,
  viewDrawing,
  viewGoal,
  viewVerdict,
} from '@/lib/labs/retry-loop/utils'
import { wrapLines } from '@/lib/labs/text'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('retry-loop', 'validation-and-retries')

/** One case after some choices. */
const after = (caseId: string, ...choices: Choice[]) =>
  choices.reduce((state, choice) => choose(spec, state, choice), {
    ...startRetry(spec),
    caseId,
  })
const draw = (caseId: string, ...choices: Choice[]) =>
  viewDrawing(spec, after(caseId, ...choices), 'en')
const field = (view: ReturnType<typeof draw>, id: string) =>
  view.fields.find((one) => one.id === id)

describe('what a choice sends', () => {
  it.each([
    ['same', [true, false, false], '1,800 tokens'],
    ['again', [true, true, true], '1,960 tokens'],
    ['exact', [true, true, true], '2,000 tokens'],
    ['person', [false, false, false], ''],
  ] as const)('%s', (choice, sent, cost) => {
    const view = draw('seal', choice)
    expect(view.pieces.map(({ isSent }) => isSent)).toEqual(sent)
    expect(view.cost).toBe(cost)
    expect(view.isErrorSent).toBe(choice === 'exact')
  })

  it('says “Try again” in the place of the error', () => {
    expect(draw('date', 'again').pieces[2]?.lines.join(' ')).toBe('“Try again”')
    expect(draw('date', 'exact').pieces[2]?.lines.join(' ')).toBe('Exact error')
  })
})

describe('what comes back', () => {
  it('fixes a slip with the exact error, and only with it', () => {
    expect(draw('date').check.isPassed).toBe(false)
    expect(draw('date', 'same').check.isPassed).toBe(false)
    expect(draw('date', 'again').check.isPassed).toBe(false)
    const fixed = draw('date', 'again', 'exact')
    expect(fixed.check.isPassed).toBe(true)
    expect(field(fixed, 'departure')).toMatchObject({
      value: '2027-01-14',
      mark: 'good',
    })
    expect(fixed.attempt).toBe('Attempt 3')
  })

  it('never finds data that is in another document', () => {
    for (const choice of ['same', 'again', 'exact'] as const) {
      const view = draw('seal', choice)
      expect(view.check.isPassed).toBe(false)
      expect(field(view, 'seal')?.mark).toBe('bad')
    }
    expect(draw('seal').elsewhere?.name).toBe('Loading sheet')
  })

  it('marks a weight that passes the check and is not in the document', () => {
    const state = after('conflict', 'exact')
    const view = viewDrawing(spec, state, 'en')
    expect(view.check.isPassed).toBe(true)
    expect(field(view, 'weights')).toMatchObject({
      value: '500, 400, 200',
      mark: 'bad',
    })
    expect(viewVerdict(spec, state, 'en').tone).toBe('false')
  })

  it('gives a person both figures and the conflict', () => {
    const view = draw('conflict', 'exact', 'person')
    expect(view.check).toMatchObject({
      by: 'person',
      code: 'conflict_detected: true',
    })
    expect(field(view, 'weights')?.value).toBe('500, 300, 200')
    expect(field(view, 'stated')?.value).toBe('1100')
    expect(view.isSplit).toBe(true)
    expect(draw('conflict').isSplit).toBe(false)
  })
})

describe('the sums of the lesson', () => {
  const sum = (text: string) =>
    text.split(', ').reduce((total, one) => total + Number(one), 0)

  it('are right in every attempt', () => {
    for (const item of spec.cases)
      for (const choice of CHOICES) {
        const { fields } = viewDrawing(
          spec,
          choose(spec, { caseId: item.id, sent: {} }, choice),
          'es',
        )
        const total = fields.find(({ name }) => name === 'calculated_total')
        if (total) expect(sum(fields[0]?.value ?? '')).toBe(Number(total.value))
      }
  })
})

describe('the challenge', () => {
  const solve = (state = startRetry(spec)) =>
    spec.cases.reduce(
      (now, item) =>
        choose(spec, { ...now, caseId: item.id }, rightChoice(item)),
      state,
    )

  it('starts with nothing solved and ends with every case', () => {
    const start = startRetry(spec)
    expect(spec.cases.some((item) => isSolved(start, item))).toBe(false)
    expect(viewGoal(spec, start, 'en').reached).toBe(false)
    const end = viewGoal(spec, solve(), 'en')
    expect(end.reached).toBe(true)
    expect(end.text).toContain('You used 3 retries, and wasted none.')
    expect(viewDrawing(spec, solve(), 'en').total).toBe('6,000 tokens')
  })

  it('counts every retry, and says how many were enough', () => {
    const { text } = viewGoal(spec, solve(after('seal', 'exact', 'same')), 'es')
    expect(text).toContain('Usó 5 reintentos. Bastaban 3.')
  })

  it('ends a case with the right choice', () => {
    const solved = after('date', 'exact')
    expect(choose(spec, solved, 'same')).toBe(solved)
    expect(viewChoices(spec, solved, 'en').map(({ mark }) => mark)).toEqual([
      null,
      null,
      'good',
      null,
    ])
  })
})

describe('the drawing', () => {
  it.each(Object.entries(FRAMES))('fits in its box: %s', (_, frame) => {
    expect(pieceX(frame, 2) + frame.piece.width).toBe(frame.inner)
    expect(frame.piece.y + frame.piece.height).toBeLessThan(frame.model.y)
    expect(attemptX(frame)).toBeGreaterThan(frame.paper.width + 20)
    expect(rowY(frame, ROWS - 1) + frame.paper.row / 2).toBeLessThan(
      paperHeight(frame),
    )
    expect(frame.paper.y + paperHeight(frame)).toBeLessThan(frame.check.y)
    expect(frame.track.y + frame.track.height).toBeLessThan(frame.height)
  })

  it('says the whole error in two lines', () => {
    for (const { error, same, again, exact } of spec.cases)
      for (const text of [error, same.error, again.error, exact.error])
        for (const locale of LOCALES)
          expect(
            wrapLines(text?.[locale] ?? '', FRAMES.narrow.check.wrap, 2).join(
              ' ',
            ),
          ).toBe(text?.[locale] ?? '')
  })

  it('shrinks the blocks of the bar when there are many', () => {
    expect(placeBlocks([2000], 160, 16_000)).toEqual([{ x: 0, width: 18 }])
    const many = placeBlocks(Array(16).fill(2000), 160, 16_000)
    expect(many.at(-1)).toEqual({ x: 150, width: 8 })
  })
})

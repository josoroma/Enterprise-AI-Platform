import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  CELLS,
  TRACK,
  VERDICT_TEXT,
} from '@/lib/labs/trace-inspector/constants'
import type { Spec, TraceState } from '@/lib/labs/trace-inspector/types'
import {
  countAll,
  countFinished,
  describeReading,
  drawCells,
  followProgress,
  isSolved,
  markStep,
  nextUnsolved,
  openConversation,
  placeBracket,
  placeStop,
  repairedParts,
  repairPart,
  setSpot,
  shareMonth,
  splitCode,
  startTrace,
  timeMoves,
  TRACK_END,
  viewAnswers,
  viewMonth,
  viewSteps,
  viewTrack,
} from '@/lib/labs/trace-inspector/utils'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const spec = labSample('trace-inspector', 'evaluating-applications')
const { conversations, parts, personCost } = spec

const USES = LAB_USES.flatMap(({ lesson, spec: use }) =>
  use.id === 'trace-inspector' ? [{ lesson, use }] : [],
)

/** Solves one conversation, or the ones named, from the start. */
const solve = (use: Spec, state: TraceState, id: string): TraceState => {
  const broken = use.conversations.find((item) => item.id === id)?.broken
  const opened = openConversation(state, id)
  const marked = markStep(use, opened, broken?.step ?? null)
  return broken ? repairPart(use, marked, broken.part) : marked
}

const solveAll = (use: Spec, ids: readonly string[]): TraceState =>
  ids.reduce((state, id) => solve(use, state, id), startTrace(use))

const opened = (id: string): TraceState =>
  openConversation(startTrace(spec), id)

const verdicts = (state: TraceState) =>
  viewSteps(spec, state, 'en').map(({ verdict }) => verdict)

describe('the conversations of the salon', () => {
  it('finish 640 times in 1,000, and people do the rest', () => {
    const all = countAll(conversations)
    expect(all).toBe(1000)
    expect(countFinished(conversations, [])).toBe(640)
    expect((all - countFinished(conversations, [])) * personCost).toBe(540)
  })

  it('finish more with each repair, up to all of them', () => {
    expect(countFinished(conversations, ['search'])).toBe(750)
    const every = parts.map(({ id }) => id)
    expect(countFinished(conversations, every)).toBe(1000)
  })

  it('break in the step and the part the lesson explains', () => {
    const broken = Object.fromEntries(
      conversations.map((item) => [item.id, item.broken]),
    )
    expect(broken.confirm).toBeUndefined()
    expect(broken.move).toMatchObject({ step: 1, part: 'tool' })
    expect(broken.nine).toMatchObject({ step: 1, part: 'data' })
  })
})

describe.each(USES)('the challenge in $lesson', ({ use }) => {
  const ids = use.conversations.map(({ id }) => id)

  it('is not met at the start, with nothing marked', () => {
    const start = startTrace(use)
    expect(start.acts).toEqual([])
    expect(use.conversations.some((item) => isSolved(item, start.acts))).toBe(
      false,
    )
  })

  it('is met by solving every conversation, in any order', () => {
    for (const order of [ids, ids.toReversed()]) {
      const { acts } = solveAll(use, order)
      expect(use.conversations.every((item) => isSolved(item, acts))).toBe(true)
      expect(countFinished(use.conversations, repairedParts(use, acts))).toBe(
        countAll(use.conversations),
      )
    }
  })

  it('has one answer for each conversation', () => {
    for (const { id, steps, broken } of use.conversations) {
      const open = openConversation(startTrace(use), id)
      const right = [null, ...steps.keys()].filter((step) => {
        const marked = markStep(use, open, step)
        return viewSteps(use, marked, 'es').every(({ canMark }) => !canMark)
      })
      expect(right).toEqual([broken?.step ?? null])
      if (!broken) continue
      const found = markStep(use, open, broken.step)
      const mends = use.parts.filter(({ id: part }) =>
        use.conversations.some(
          (item) =>
            item.id === id && isSolved(item, repairPart(use, found, part).acts),
        ),
      )
      expect(mends.map(({ id: part }) => part)).toEqual([broken.part])
    }
  })
})

describe('judging', () => {
  it('points back to the tool from the result of the canceled appointment', () => {
    const later = markStep(spec, opened('move'), 2)
    expect(verdicts(later)).toEqual([null, null, 'after'])
    expect(describeReading(spec, later, 'en')).toBe(
      'That step went wrong because something had already failed. Check the steps before it.',
    )
    const found = markStep(spec, later, 1)
    expect(verdicts(found)).toEqual(['well', 'failed', 'after'])
  })

  it('solves the conversation that went well with "Everything went well"', () => {
    const solved = markStep(spec, opened('confirm'), null)
    expect(verdicts(solved)).toEqual(['well', 'well', 'well'])
    expect(describeReading(spec, solved, 'es')).toBe(
      'Todos los pasos salieron bien. Así terminan 640 de las 1,000 conversaciones del mes.',
    )
    // It already finished, so nothing is gained.
    expect(viewMonth(spec, solved, 'en').finish).toBe('640 of 1,000 (64%)')
  })

  it('blames the data of the call with the time "9", not the tool', () => {
    const found = markStep(spec, opened('nine'), 1)
    expect(describeReading(spec, found, 'en')).toBe(
      'The tool was right. “9” could be read two ways, and the system took the evening. What needs repair?',
    )
    const wrong = repairPart(spec, found, 'tool')
    expect(describeReading(spec, wrong, 'en')).toMatch(
      /^With that change, this conversation turns out the same\./,
    )
    expect(viewMonth(spec, wrong, 'en').finish).toBe('640 of 1,000 (64%)')
    expect(verdicts(repairPart(spec, wrong, 'data'))).toEqual([
      'well',
      'repaired',
      'gone',
    ])
  })

  it('does not say that a step which went well is the answer', () => {
    const said = 'That step went well with what it got. Check the others.'
    for (const id of ['confirm', 'child'])
      expect(describeReading(spec, markStep(spec, opened(id), 0), 'en')).toBe(
        said,
      )
    expect(
      describeReading(spec, markStep(spec, opened('child'), null), 'en'),
    ).toBe('A step failed. Compare what each one got with what it passed on.')
  })

  it('ignores what was already said, and what is not being asked', () => {
    const start = opened('child')
    expect(repairPart(spec, start, 'search')).toBe(start)
    const found = markStep(spec, start, 1)
    expect(markStep(spec, found, 0)).toBe(found)
    expect(markStep(spec, found, 1)).toBe(found)
    const solved = repairPart(spec, found, 'search')
    expect(repairPart(spec, solved, 'answer')).toBe(solved)
  })

  it('keeps each conversation as the reader left it', () => {
    const halfway = markStep(spec, opened('child'), 1)
    const elsewhere = markStep(spec, openConversation(halfway, 'move'), 2)
    const back = openConversation(elsewhere, 'child')
    expect(verdicts(back)).toEqual(['well', 'failed', 'after'])
    const child = conversations.find(({ id }) => id === 'child')
    expect(child && followProgress(child, back.acts).stage).toBe('part')
  })

  it('goes around to the next conversation without an answer', () => {
    expect(nextUnsolved(spec, opened('friday'))).toBe('confirm')
    const two = solveAll(spec, ['confirm', 'child'])
    expect(nextUnsolved(spec, two)).toBe('cancel')
    const every = conversations.map(({ id }) => id)
    expect(nextUnsolved(spec, solveAll(spec, every))).toBeNull()
  })
})

describe('the reading', () => {
  it('starts with the month', () => {
    expect(describeReading(spec, startTrace(spec), 'es')).toBe(
      'Terminan 640 de 1,000 conversaciones. Las otras 360 las atiende una persona y cuestan 540 dólares al mes.',
    )
    expect(describeReading(spec, startTrace(spec), 'en')).toBe(
      '640 of 1,000 conversations finish. A person handles the other 360, which cost $540 a month.',
    )
  })

  it('says what was repaired and how many finish now', () => {
    expect(describeReading(spec, solveAll(spec, ['child']), 'es')).toBe(
      'Separar las reglas para niños y volver a cargar los documentos. Con ese cambio, ahora terminan 750 de 1,000.',
    )
  })

  it('says that no real application reaches all of them', () => {
    const broken = conversations.flatMap(({ id, broken: part }) =>
      part ? [id] : [],
    )
    const state = solveAll(spec, broken)
    expect(describeReading(spec, state, 'en')).toMatch(
      /With that change, all 1,000 now finish\. In a real application, some are always left unfinished\.$/,
    )
    const last = openConversation(state, 'confirm')
    expect(describeReading(spec, last, 'es')).toBe(
      'Terminan las 1,000 conversaciones. En una aplicación real siempre queda alguna sin terminar.',
    )
  })

  it('has no empty slot in any state', () => {
    for (const locale of LOCALES)
      for (const { id, steps } of conversations)
        for (const step of [null, ...steps.keys()]) {
          const marked = markStep(spec, opened(id), step)
          const tried = parts.map((part) => repairPart(spec, marked, part.id))
          for (const state of [marked, ...tried]) {
            const { picture } = viewTrack(spec, state, locale)
            const month = viewMonth(spec, state, locale)
            const reading = describeReading(spec, state, locale)
            const said = [picture, reading, month.picture, month.rest]
            expect(said.join(' ')).not.toMatch(/[{}]|undefined|NaN/)
          }
        }
  })
})

describe('the track', () => {
  it('stops the train where the reader has followed it to', () => {
    const start = viewTrack(spec, opened('friday'), 'en')
    expect(start.train).toEqual(placeStop(0, 4))
    expect(start.picture).toBe(
      'A track with 4 stops, one for each step. The train is at stop 1.',
    )
    const second = viewTrack(spec, markStep(spec, opened('friday'), 1), 'en')
    expect(second.train).toEqual(placeStop(1, 4))
    expect(second.stops.map(({ look }) => look)).toEqual([
      'passed',
      'passed',
      'ahead',
      'ahead',
    ])
  })

  it('leaves the train in place when a later step is marked', () => {
    const track = viewTrack(spec, markStep(spec, opened('child'), 2), 'en')
    expect(track.train).toEqual(placeStop(0, 3))
    expect(track.stops.map(({ pointsBack }) => pointsBack)).toEqual([
      false,
      false,
      true,
    ])
    expect(track.break?.state).toBe('hidden')
  })

  it('breaks at the first step that failed and is whole after the repair', () => {
    const found = markStep(spec, opened('friday'), 2)
    const broken = viewTrack(spec, found, 'es')
    expect(broken).toMatchObject({
      isOff: true,
      hasArrived: false,
      train: placeStop(2, 4),
      break: { spot: placeStop(2, 4), state: 'broken' },
      picture: 'La vía está rota en la parada 3 y el tren se salió ahí.',
    })
    expect(broken.stops[2]?.look).toBe('failed')
    const mended = viewTrack(spec, repairPart(spec, found, 'workflow'), 'es')
    expect(mended.stops.map(({ look }) => look)).toEqual([
      'passed',
      'passed',
      'mended',
      'passed',
    ])
    expect(mended).toMatchObject({
      isOff: false,
      hasArrived: true,
      train: TRACK_END,
      break: { state: 'mended' },
      picture: 'La vía está reparada en la parada 3 y el tren llegó al final.',
    })
  })

  it('has nothing to break when everything went well', () => {
    const track = viewTrack(spec, markStep(spec, opened('confirm'), null), 'en')
    expect(track.break).toBeNull()
    expect(track.train).toEqual(TRACK_END)
  })

  it('sends the train again after a wrong repair, only while it is open', () => {
    const found = markStep(spec, opened('child'), 1)
    expect(viewTrack(spec, found, 'en').from).toBeNull()
    const wrong = repairPart(spec, found, 'tool')
    const again = viewTrack(spec, wrong, 'en')
    expect(again.from).toEqual(placeStop(0, 3))
    expect(again.train).toEqual(placeStop(1, 3))
    expect(again.run).not.toBe(viewTrack(spec, found, 'en').run)
    expect(viewTrack(spec, openConversation(wrong, 'child'), 'en').from).toBe(
      null,
    )
  })

  it('keeps the train inside, at both sizes and with 3 to 5 steps', () => {
    // From the middle of a train to its front, and to the end of a broken piece.
    const front = 1.95
    const piece = 2.875
    const endMark = 2 * TRACK.endMark
    // The least a step takes, down the page and across it.
    for (const length of [6.5, 8.5])
      for (const count of [3, 4, 5]) {
        const total = count * (length + TRACK.gap)
        const place = ({ at, off }: { at: number; off: number }) =>
          (at / 100) * total + off
        const end = place(TRACK_END)
        const last = place(placeStop(count - 1, count))
        expect(end + front).toBeLessThan(total - TRACK.gap)
        // It goes on from the last stop, never back.
        expect(end).toBeGreaterThan(last)
        expect(last + piece).toBeLessThan(total - TRACK.gap - endMark)
        for (const index of Array.from({ length: count }).keys()) {
          const at = place(placeStop(index, count))
          expect(at).toBeCloseTo(index * (length + TRACK.gap) + TRACK.stop)
        }
      }
  })

  it('is placed with the two variables its classes read', () => {
    expect(setSpot(placeStop(1, 4))).toEqual({
      '--at': 25,
      '--off': TRACK.stop,
    })
  })
})

describe('the motion', () => {
  const time = (state: TraceState, still = false) =>
    timeMoves(state, viewTrack(spec, state, 'en'), still)
  const found = markStep(spec, opened('child'), 1)
  const solved = repairPart(spec, found, 'search')

  it('leaves the track at the end of the run, and is back on it before going on', () => {
    const { run, tilt } = time(found)
    expect(run).toMatchObject({ delay: 0, duration: 0.6 })
    expect(tilt.delay).toBeGreaterThan(0.5)
    const after = time(solved)
    expect(after.tilt.delay).toBe(0)
    expect(after.run.delay).toBe(after.tilt.duration)
    expect(after.fill).toEqual({ delay: 0.85, duration: 0.4 })
  })

  it('does not fill the month again when a solved one is opened', () => {
    expect(time(openConversation(solved, 'child')).fill.delay).toBe(0)
  })

  it('shows the end at once to a reader who wants less motion', () => {
    for (const state of [found, solved])
      expect(time(state, true)).toEqual({
        run: { duration: 0 },
        tilt: { duration: 0 },
        fill: { delay: 0, duration: 0 },
      })
  })
})

describe('the month', () => {
  const marks = CELLS.columns * CELLS.rows

  it('fills a share of the marks, the same as of the conversations', () => {
    const filled = (state: TraceState) =>
      viewMonth(spec, state, 'en').cells.filter((cell) => cell.isFilled).length
    expect(filled(startTrace(spec))).toBe(64)
    expect(filled(solveAll(spec, ['child']))).toBe(75)
    expect(
      filled(
        solveAll(
          spec,
          conversations.map(({ id }) => id),
        ),
      ),
    ).toBe(marks)
  })

  it('gives each repair the next marks, in the order it was made', () => {
    expect(shareMonth(spec, solveAll(spec, ['move', 'child']).acts)).toEqual([
      { id: 'confirm', from: 0, to: 64 },
      { id: 'move', from: 64, to: 71 },
      { id: 'child', from: 71, to: 82 },
    ])
  })

  it('says how many go like this one only once it is solved', () => {
    // Its conversations finish from the start, which would say it went well.
    const start = viewMonth(spec, opened('confirm'), 'en')
    expect(start.bracket).toBeNull()
    expect(start.picture).not.toContain('640')
    const found = markStep(spec, opened('child'), 1)
    expect(viewMonth(spec, found, 'en').bracket).toBeNull()
    const solved = viewMonth(spec, repairPart(spec, found, 'search'), 'en')
    expect(solved.bracket?.label).toBe('110 like this one')
    expect(solved.cells.filter(({ isOwn }) => isOwn)).toHaveLength(11)
    expect(solved).toMatchObject({
      finish: '750 of 1,000 (75%)',
      rest: '$375 a month',
      picture:
        'The month as 100 marks. The 75 filled ones are the conversations that finish. 110 like this one.',
    })
  })

  it('goes from one edge to the other, with room between the marks', () => {
    const cells = drawCells(64, undefined)
    expect(cells).toHaveLength(marks)
    expect(cells[0]?.x).toBe(0)
    expect((cells.at(-1)?.x ?? 0) + CELLS.width).toBeCloseTo(100)
    for (const [index, { x, y, isOwn, turn }] of cells.entries()) {
      expect([isOwn, turn]).toEqual([false, 0])
      const next = cells[index + CELLS.rows]
      if (next) {
        expect(next.y).toBe(y)
        expect(next.x - x).toBeGreaterThan(1.3 * CELLS.width)
      }
    }
  })

  it('fills the marks of a repair one after another', () => {
    const own = drawCells(75, { from: 64, to: 75 }).slice(64, 75)
    expect(own[0]?.turn).toBe(0)
    for (const [index, { turn }] of own.entries()) {
      expect(turn).toBeLessThan(1)
      expect(turn).toBeGreaterThan(own[index - 1]?.turn ?? -1)
    }
  })

  it('puts the bracket under the marks it speaks of', () => {
    for (const [from, to] of [
      [0, 1],
      [0, 64],
      [64, 75],
      [75, 83],
      [98, marks],
    ] as const) {
      const { before, after } = placeBracket({ from, to })
      const own = drawCells(to, { from, to }).filter(({ isOwn }) => isOwn)
      expect(before).toBeCloseTo(Math.min(...own.map(({ x }) => x)))
      expect(100 - after).toBeCloseTo(
        Math.max(...own.map(({ x }) => x)) + CELLS.width,
      )
    }
  })
})

describe('the words', () => {
  it('sets the names of tools apart, and nothing else', () => {
    expect(splitCode('Llama a cancel_appointment.')).toEqual([
      { text: 'Llama a ', isCode: false },
      { text: 'cancel_appointment', isCode: true },
      { text: '.', isCode: false },
    ])
    expect(splitCode('Cancelar siempre es gratis')).toHaveLength(1)
  })

  it('asks for the part only once the step is right', () => {
    const start = opened('cancel')
    expect(viewAnswers(spec, start, 'en')).toEqual({
      allWell: { isRight: false, isWrong: false },
      parts: null,
    })
    const wrong = repairPart(spec, markStep(spec, start, 2), 'workflow')
    const { allWell, parts: shown } = viewAnswers(spec, wrong, 'en')
    expect(allWell).toBeNull()
    expect(shown?.map(({ id }) => id).toSorted()).toEqual(
      parts.map(({ id }) => id).toSorted(),
    )
    expect(shown?.flatMap(({ id, isWrong }) => (isWrong ? [id] : []))).toEqual([
      'workflow',
    ])
  })

  it.each(USES)(
    'does not list the parts in the order of their conversations in $lesson',
    ({ use }) => {
      const broken = use.conversations.filter((item) => item.broken)
      const [first] = broken
      const state = markStep(
        use,
        openConversation(startTrace(use), first?.id ?? ''),
        first?.broken?.step ?? null,
      )
      const shown = viewAnswers(use, state, 'es').parts ?? []
      const places = broken.map((item) =>
        shown.findIndex(({ id }) => id === item.broken?.part),
      )
      // Neither the next button nor the one before it, two times in a row.
      const jumps = places
        .slice(1)
        .map((at, index) => at - (places[index] ?? 0))
      for (const [index, jump] of jumps.entries())
        expect(Math.abs(jump) === 1 && jump === jumps[index + 1]).toBe(false)
    },
  )

  it('keeps the labels of a step clear of its platform', () => {
    for (const { es, en } of Object.values(VERDICT_TEXT))
      expect(Math.max(es.length, en.length)).toBeLessThanOrEqual(12)
  })
})

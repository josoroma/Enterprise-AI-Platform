import { describe, expect, it } from 'vitest'

import { OLD_ANSWER, PASS, THRESHOLD } from '@/lib/labs/claim-checker/constants'
import type { CheckerState, Claim, Edit } from '@/lib/labs/claim-checker/types'
import {
  chooseClaim,
  choosePassage,
  chooseVerdict,
  countChecked,
  editClaim,
  isAllChecked,
  isSent,
  letterOf,
  listMarks,
  lookOfNote,
  moveThreshold,
  nextUnchecked,
  openScores,
  reaches,
  readSheet,
  scoreAnswer,
  startChecker,
  statusOf,
  stepAhead,
  switchSource,
} from '@/lib/labs/claim-checker/utils'
import type { ClaimCheckerSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const trip = labSample('claim-checker', 'strengths-and-limits')
const bus = labSample('claim-checker', 'ai-threats-and-grounding')
const { claims } = bus

const edit = (change: (claim: Claim) => Edit) =>
  Object.fromEntries(claims.map((claim) => [claim.id, change(claim)]))

/** The right answer to a claim, as a reader gives it. */
const solve = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  { id, verdict, passage }: Claim,
): CheckerState => {
  const said = chooseVerdict(spec, chooseClaim(state, id), verdict)
  return passage ? choosePassage(spec, said, passage) : said
}

const solveAll = (spec: ClaimCheckerSpec): CheckerState =>
  spec.claims.reduce(
    (state, claim) => solve(spec, state, claim),
    startChecker(spec),
  )

/** The scores, with the changes the reader made to some claims. */
const edited = (changes: Record<string, Edit>): CheckerState =>
  Object.entries(changes).reduce(
    (state, [id, change]) => editClaim(bus, chooseClaim(state, id), change),
    openScores(bus, solveAll(bus)),
  )

describe('scoreAnswer', () => {
  it('starts with three of five supported and four on the subject', () => {
    expect(scoreAnswer(claims, {})).toEqual({ grounding: 0.6, relevance: 0.8 })
  })

  it('counts a corrected claim like a supported one', () => {
    expect(scoreAnswer(claims, { 'one-day': 'correct' })?.grounding).toBe(0.8)
  })

  it('reaches 1 on both without what fails or is off the subject', () => {
    const kept = edit(({ verdict, isOffTopic }) =>
      verdict === 'supported' && !isOffTopic ? 'keep' : 'remove',
    )
    expect(scoreAnswer(claims, kept)).toEqual({ grounding: 1, relevance: 1 })
  })

  it('has no score for an answer with nothing left', () => {
    expect(
      scoreAnswer(
        claims,
        edit(() => 'remove'),
      ),
    ).toBeUndefined()
  })
})

describe('an answer goes out', () => {
  it('when both scores reach the threshold', () => {
    const scores = { grounding: 0.8, relevance: 0.75 }
    expect(isSent(scores, 75)).toBe(true)
    expect(isSent(scores, 76)).toBe(false)
    expect(isSent(undefined, THRESHOLD.min)).toBe(false)
  })

  it('by the two decimals the reader sees', () => {
    // 2 of 3 shows as 0.67.
    expect(reaches(2 / 3, 67)).toBe(true)
    expect(reaches(2 / 3, 68)).toBe(false)
  })
})

describe('the claims of strengths-and-limits', () => {
  it('fail in three of six, as its finding says', () => {
    const verdicts = trip.claims.map(({ verdict }) => verdict)
    expect(verdicts.toSorted()).toEqual([
      'contradicted',
      'not-found',
      'not-found',
      'supported',
      'supported',
      'supported',
    ])
  })
})

describe('checking a claim', () => {
  const start = startChecker(trip)
  const [first, second] = trip.claims
  const lost = trip.claims.find(({ verdict }) => verdict === 'not-found')
  if (!first || !second || !lost) throw new Error('The sample changed')

  it('opens with nothing checked and nothing that tells claims apart', () => {
    for (const spec of [trip, bus]) {
      const state = startChecker(spec)
      expect(countChecked(spec, state)).toBe(0)
      expect(listMarks(spec, state)).toEqual([])
      expect(
        new Set(spec.claims.map((claim) => statusOf(state, claim, {}))),
      ).toEqual(new Set(['unchecked']))
      expect(
        new Set(spec.passages.map(({ id }) => lookOfNote(spec, state, id))),
      ).toEqual(new Set(['plain']))
    }
  })

  it('takes the verdict and the note, in any order', () => {
    const verdictFirst = chooseVerdict(trip, start, 'supported')
    expect(countChecked(trip, verdictFirst)).toBe(0)
    const noteFirst = choosePassage(trip, start, 'p1')
    expect(countChecked(trip, noteFirst)).toBe(0)
    expect(countChecked(trip, choosePassage(trip, verdictFirst, 'p1'))).toBe(1)
    expect(
      countChecked(trip, chooseVerdict(trip, noteFirst, 'supported')),
    ).toBe(1)
  })

  it('is not right with the right verdict and another note', () => {
    const state = choosePassage(
      trip,
      chooseVerdict(trip, start, 'supported'),
      'p3',
    )
    expect(countChecked(trip, state)).toBe(0)
    expect(state.tries).toEqual({ c1: 1 })
    expect(listMarks(trip, state)).toEqual([
      { claim: 'c1', passage: 'p3', kind: 'snapped', isCurrent: true },
    ])
    // The note to read again stands out, and the one chosen stays chosen.
    expect(lookOfNote(trip, state, 'p1')).toBe('hinted')
    expect(lookOfNote(trip, state, 'p3')).toBe('picked')
  })

  it('keeps the note when only the verdict changes', () => {
    const on = chooseClaim(start, second.id)
    const miss = choosePassage(trip, chooseVerdict(trip, on, 'supported'), 'p2')
    expect(countChecked(trip, miss)).toBe(0)
    const right = chooseVerdict(trip, miss, 'contradicted')
    expect(countChecked(trip, right)).toBe(1)
  })

  it('takes back that no note says it once a note is chosen', () => {
    const none = chooseVerdict(trip, start, 'not-found')
    expect(none.tries).toEqual({ c1: 1 })
    const note = choosePassage(trip, none, 'p1')
    expect(note.answers.c1).toEqual({ verdict: null, passage: 'p1' })
    expect(note.tries).toEqual({ c1: 1 })
  })

  it('never gives away that no note says it', () => {
    const on = chooseClaim(start, lost.id)
    const miss = choosePassage(trip, chooseVerdict(trip, on, 'supported'), 'p1')
    expect(trip.passages.map(({ id }) => lookOfNote(trip, miss, id))).toEqual([
      'picked',
      'plain',
      'plain',
      'plain',
    ])
  })

  it('leaves a checked claim as it is', () => {
    const state = solve(trip, start, first)
    expect(chooseVerdict(trip, state, 'not-found')).toBe(state)
    expect(choosePassage(trip, state, 'p4')).toBe(state)
  })

  it('goes on to the next claim left, and around', () => {
    const last = trip.claims.at(-1)?.id ?? ''
    expect(nextUnchecked(trip, solve(trip, start, first))).toBe(second.id)
    expect(nextUnchecked(trip, chooseClaim(start, last))).toBe(first.id)
    expect(nextUnchecked(trip, solveAll(trip))).toBeNull()
  })
})

describe('the goal', () => {
  it('is the claims of an answer without scores', () => {
    expect(isAllChecked(trip, startChecker(trip))).toBe(false)
    expect(isAllChecked(trip, solveAll(trip))).toBe(true)
    expect(stepAhead(trip, solveAll(trip))).toMatchObject({
      label: 'restart',
      to: startChecker(trip),
    })
  })

  it('is both scores over the line, and checking is not enough', () => {
    const state = openScores(bus, solveAll(bus))
    expect(isAllChecked(bus, state)).toBe(true)
    expect(state.isMet).toBe(false)
    expect(isSent(scoreAnswer(claims, {}), PASS * 100)).toBe(false)
    expect(stepAhead(bus, state)).toBeNull()
  })

  it.each([
    { 'one-day': 'correct', free: 'correct', suitcase: 'remove' },
    { 'one-day': 'remove', free: 'remove', suitcase: 'remove' },
  ] satisfies Record<string, Edit>[])('is met with %o', (changes) => {
    expect(edited(changes).isMet).toBe(true)
  })

  it('needs both scores', () => {
    expect(edited({ 'one-day': 'correct', free: 'correct' }).isMet).toBe(false)
    expect(edited({ suitcase: 'remove' }).isMet).toBe(false)
  })

  it('does not move with the threshold, and stays met', () => {
    const low = moveThreshold(edited({}), THRESHOLD.min)
    expect(editClaim(bus, low, 'keep').isMet).toBe(false)
    const met = edited({
      'one-day': 'correct',
      free: 'correct',
      suitcase: 'remove',
    })
    expect(editClaim(bus, met, 'keep').isMet).toBe(true)
  })

  it('opens the scores on a claim that fails', () => {
    expect(openScores(bus, solveAll(bus)).claim).toBe('one-day')
  })
})

describe('an old source', () => {
  const met = edited({
    'one-day': 'correct',
    free: 'correct',
    suitcase: 'remove',
  })
  const step = stepAhead(bus, met)
  const old = switchSource(met)

  it('comes after the goal', () => {
    expect(step).toEqual({ label: 'changeSource', isMain: true, to: old })
  })

  it('gives a wrong answer both scores at 1', () => {
    const sheet = readSheet(bus, old)
    expect(scoreAnswer(sheet.claims, sheet.edits)).toEqual({
      grounding: 1,
      relevance: 1,
    })
    expect(sheet.claims.map(({ id }) => id)).toEqual([OLD_ANSWER])
    expect(sheet.current.text).toEqual(bus.scores?.outdated.claim)
    expect(sheet.old).toBe('refunds')
    expect(sheet.passages.map(({ title }) => title)).toEqual([
      bus.scores?.outdated.title,
      ...bus.passages.slice(1).map(({ title }) => title),
    ])
  })

  it('looks as good on the board as a current one', () => {
    expect(listMarks(bus, old)).toEqual([
      {
        claim: OLD_ANSWER,
        passage: 'refunds',
        kind: 'supported',
        isCurrent: true,
      },
    ])
    expect(lookOfNote(bus, old, 'refunds')).toBe('supported')
  })

  it('goes back to the answer as the reader left it', () => {
    expect(stepAhead(bus, old)).toEqual({
      label: 'restoreSource',
      isMain: false,
      to: { ...met, hasSwitched: true },
    })
    expect(stepAhead(bus, switchSource(old))).toMatchObject({
      label: 'changeSource',
      isMain: false,
    })
    expect(readSheet(bus, met).old).toBeNull()
  })
})

describe('listMarks', () => {
  it('ties each checked claim in its own way', () => {
    expect(
      listMarks(trip, solveAll(trip)).map(({ kind, passage }) => [
        kind,
        letterOf(trip.passages, passage),
      ]),
    ).toEqual([
      ['supported', 'A'],
      ['contradicted', 'B'],
      ['supported', 'B'],
      ['loose', ''],
      ['supported', 'C'],
      ['loose', ''],
    ])
  })

  it('takes away the thread of a claim that was removed', () => {
    const state = edited({ free: 'remove', 'one-day': 'correct' })
    const marks = listMarks(bus, state)
    expect(marks.map(({ claim }) => claim)).not.toContain('free')
    expect(marks.find(({ claim }) => claim === 'one-day')?.kind).toBe(
      'supported',
    )
  })

  it('forgets a try once the reader looks at another claim', () => {
    const half = chooseVerdict(trip, startChecker(trip), 'supported')
    expect(listMarks(trip, half)).toEqual([
      { claim: 'c1', passage: null, kind: 'waiting', isCurrent: true },
    ])
    expect(listMarks(trip, chooseClaim(half, 'c2'))).toEqual([])
  })
})

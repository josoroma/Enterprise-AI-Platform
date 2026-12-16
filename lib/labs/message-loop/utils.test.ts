import { describe, expect, it } from 'vitest'

import type { LoopState, Move } from '@/lib/labs/message-loop/types'
import {
  countMessages,
  decide,
  listMoves,
  numberCalls,
  rightMove,
  startLoop,
  stopReason,
} from '@/lib/labs/message-loop/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('message-loop', 'agentic-loop')
const { responses } = spec

const play = (...moves: Move[]): LoopState =>
  moves.reduce((state, move) => decide(spec, state, move), startLoop())

describe('the rule of the loop', () => {
  it('goes on while Claude asks for tools and ends when it does not', () => {
    expect(responses.map(stopReason)).toEqual([
      'tool_use',
      'tool_use',
      'tool_use',
      'end_turn',
    ])
    expect(responses.map(rightMove)).toEqual(['run', 'run', 'run', 'end'])
  })

  it('does not look at the text', () => {
    for (const response of responses)
      expect(
        rightMove({ ...response, text: { es: 'Listo.', en: 'Done.' } }),
      ).toBe(rightMove(response))
  })

  it('offers the right move and two mistakes, always in the same places', () => {
    for (const response of responses) {
      const moves = listMoves(response)
      expect(new Set(moves).size).toBe(3)
      expect(moves.slice(0, 2)).toEqual(['run', 'end'])
      expect(moves).toContain(rightMove(response))
    }
  })
})

describe('a choice', () => {
  it('adds the response and its results to the list when it is right', () => {
    expect(countMessages(startLoop())).toBe(1)
    expect(play('run')).toEqual({ step: 1, tried: [], isDone: false })
    expect([play('run'), play('run', 'run')].map(countMessages)).toEqual([3, 5])
  })

  it('leaves the list as it was when it is a mistake', () => {
    const state = play('run', 'end')
    expect(state).toEqual({ step: 1, tried: ['end'], isDone: false })
    expect(countMessages(state)).toBe(3)
  })

  it('remembers each mistake once, the latest last, until a right choice', () => {
    expect(play('end', 'continue', 'end').tried).toEqual(['continue', 'end'])
    expect(play('end', 'continue', 'run').tried).toEqual([])
  })

  it('ends the loop only with the last response', () => {
    expect(play('run', 'run', 'run').isDone).toBe(false)
    const end = play('run', 'run', 'run', 'end')
    expect(end).toEqual({ step: 3, tried: [], isDone: true })
    expect(decide(spec, end, 'run')).toBe(end)
  })

  it('ignores what the response does not offer', () => {
    const state = startLoop()
    expect(decide(spec, state, 'cap')).toBe(state)
    expect(decide(spec, { ...state, step: 9 }, 'run').step).toBe(9)
  })
})

describe('numberCalls', () => {
  it('goes on from one response to the next', () => {
    expect(
      responses.map((_, step) =>
        numberCalls(spec, step).map(({ number }) => number),
      ),
    ).toEqual([[1], [2, 3], [4], []])
  })

  it('has nothing before the first response or after the last', () => {
    expect(numberCalls(spec, -1)).toEqual([])
    expect(numberCalls(spec, 9)).toEqual([])
  })
})

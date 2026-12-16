import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  describeDrawing,
  readLoop,
  viewCount,
  viewMoves,
  viewScreen,
  viewSlot,
} from '@/lib/labs/message-loop/texts'
import type { LoopState, Move } from '@/lib/labs/message-loop/types'
import {
  decide,
  listMoves,
  rightMove,
  startLoop,
} from '@/lib/labs/message-loop/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('message-loop', 'agentic-loop')
const { responses } = spec

const play = (...moves: Move[]): LoopState =>
  moves.reduce((state, move) => decide(spec, state, move), startLoop())

/** Every place in the loop with every mistake that can be made there. */
const mistakes = responses.flatMap((response, step) =>
  listMoves(response)
    .filter((move) => move !== rightMove(response))
    .map((move) => ({
      step,
      move,
      state: { step, tried: [move], isDone: false } satisfies LoopState,
    })),
)

describe.each(LOCALES)('%s', (locale) => {
  it.each(mistakes)('explains $move at response $step', ({ state }) => {
    const { tone, verdict, text } = readLoop(spec, state, locale)
    expect(tone).toBe('wrong')
    expect(verdict).toBeTruthy()
    expect(text).not.toMatch(/\{\w+\}|undefined/)
    expect(viewSlot(spec, state, locale).tone).toBe('wrong')
    expect(describeDrawing(spec, state, locale)).not.toMatch(
      /\{[a-z]+\}|undefined/,
    )
  })

  it('gives a different reason for each kind of mistake', () => {
    const reasons = mistakes.map(
      ({ state }) => readLoop(spec, state, locale).text,
    )
    expect(new Set(reasons).size).toBe(reasons.length)
  })

  it('explains every right choice with its `stop_reason`', () => {
    for (const moves of [
      ['run'],
      ['run', 'run'],
      ['run', 'run', 'run'],
      ['run', 'run', 'run', 'end'],
    ] satisfies Move[][]) {
      const { tone, text } = readLoop(spec, play(...moves), locale)
      expect(tone).toBe('right')
      expect(text).toContain(
        moves.includes('end') ? '`end_turn`' : '`tool_use`',
      )
      expect(text).not.toMatch(/\{\w+\}/)
    }
  })
})

describe('what the customer sees', () => {
  const read = (...moves: Move[]) => viewScreen(spec, play(...moves), 'en')

  it('is nothing until the program shows something', () => {
    expect(read()).toEqual({ tone: 'open', text: null })
    expect(read('run', 'run')).toEqual({ tone: 'open', text: null })
  })

  it('is a promise nobody kept when the program ends with the third text', () => {
    expect(read('run', 'run', 'end')).toEqual({
      tone: 'wrong',
      text: responses[2]?.text.en,
    })
  })

  it('is an apology when the API rejects the list or the rounds run out', () => {
    const error = 'Something went wrong. Try again later.'
    expect(read('continue').text).toBe(error)
    expect(read('run', 'partial').text).toBe(error)
    expect(read('run', 'run', 'cap').text).toBe(
      'We couldn’t finish your request.',
    )
  })

  it('is still nothing when the program goes on after the end', () => {
    expect(read('run', 'run', 'run', 'run').text).toBeNull()
    expect(read('run', 'run', 'run', 'continue').text).toBeNull()
  })

  it('is the last response at the end', () => {
    expect(read('run', 'run', 'run', 'end')).toEqual({
      tone: 'right',
      text: responses[3]?.text.en,
    })
  })
})

it('shows which calls were left without a result', () => {
  const chips = (...moves: Move[]) => viewSlot(spec, play(...moves), 'es').chips
  expect(chips('run', 'end')).toEqual([
    { number: 2, isMissing: true },
    { number: 3, isMissing: true },
  ])
  expect(chips('run', 'partial')).toEqual([
    { number: 2, isMissing: false },
    { number: 3, isMissing: true },
  ])
  expect(chips('continue')).toEqual([])
})

it('counts the rounds and the messages in words', () => {
  expect(viewCount(play(), 'es')).toBe('1 mensaje')
  expect(viewCount(play('run', 'run'), 'en')).toBe('5 messages')
  expect(viewMoves(spec, play('run', 'run', 'cap'), 'es').at(-1)).toEqual({
    move: 'cap',
    label: 'Terminar: ya van 3 vueltas',
    isTried: true,
  })
})

it('says everything the drawing shows', () => {
  expect(describeDrawing(spec, play('run'), 'en')).toBe(
    'The list your program sends to Claude has 3 messages. Result of call 1: B12 pads. Claude’s response 2: They’re the B12. I’ll check both shops for them. It asks for check_stock {"part": "B12", "shop": "Centro"}, id 2 and check_stock {"part": "B12", "shop": "Norte"}, id 3. Its stop_reason is tool_use. Your program decides. The customer is waiting for an answer.',
  )
  expect(describeDrawing(spec, play('run', 'partial'), 'es')).toContain(
    'Su programa: llamada 3, falta uno: error 400. El cliente lee: Algo salió mal. Intente más tarde.',
  )
  expect(describeDrawing(spec, play('run', 'run', 'run'), 'en')).toContain(
    'Result of call 4: Held until 6 p.m. Claude’s response 4:',
  )
})

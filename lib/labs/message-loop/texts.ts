import { formatList } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { MESSAGE_LOOP_TEXT, MOVE_TEXT } from '@/lib/labs/message-loop/constants'
import type { MessageLoopSpec } from '@/lib/labs/message-loop/schema'
import type {
  LoopState,
  MoveView,
  ReadingView,
  ScreenView,
  SlotView,
} from '@/lib/labs/message-loop/types'
import {
  countMessages,
  listMoves,
  numberCalls,
  responseAt,
  stopReason,
} from '@/lib/labs/message-loop/utils'

const say = (
  name: keyof typeof MESSAGE_LOOP_TEXT,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(pick(MESSAGE_LOOP_TEXT[name], locale), values)

export const viewMoves = (
  spec: MessageLoopSpec,
  state: LoopState,
  locale: Locale,
): MoveView[] => {
  const response = responseAt(spec, state)
  return (response ? listMoves(response) : []).map((move) => ({
    move,
    label: fillText(pick(MOVE_TEXT[move], locale), { n: state.step + 1 }),
    isTried: state.tried.includes(move),
  }))
}

/** What the program did, and which results it sent or left out. */
export const viewSlot = (
  spec: MessageLoopSpec,
  state: LoopState,
  locale: Locale,
): SlotView => {
  if (state.isDone)
    return { tone: 'right', text: say('slotRight', locale), chips: [] }
  const move = state.tried.at(-1)
  if (!move) return { tone: 'open', text: say('slotOpen', locale), chips: [] }
  const numbers = numberCalls(spec, state.step).map(({ number }) => number)
  const wrong = (
    name: keyof typeof MESSAGE_LOOP_TEXT,
    chips: SlotView['chips'] = [],
  ): SlotView => ({ tone: 'wrong', text: say(name, locale), chips })
  switch (move) {
    case 'run':
      return wrong('slotNothing')
    case 'end':
    case 'cap':
      return wrong(
        'slotNotRun',
        numbers.map((number) => ({ number, isMissing: true })),
      )
    case 'partial':
      return wrong(
        'slotMissing',
        numbers.map((number, at) => ({ number, isMissing: at > 0 })),
      )
    case 'continue':
      return wrong(numbers.length > 0 ? 'slotRejected' : 'slotAgain')
  }
}

export const viewScreen = (
  spec: MessageLoopSpec,
  state: LoopState,
  locale: Locale,
): ScreenView => {
  const response = responseAt(spec, state)
  const move = state.tried.at(-1)
  if (!response || (!state.isDone && !move)) return { tone: 'open', text: null }
  const text = pick(response.text, locale)
  if (state.isDone) return { tone: 'right', text }
  if (move === 'end') return { tone: 'wrong', text }
  if (move === 'cap') return { tone: 'wrong', text: say('screenCut', locale) }
  // With nothing left to ask for, the customer only waits longer.
  return stopReason(response) === 'tool_use'
    ? { tone: 'wrong', text: say('screenError', locale) }
    : { tone: 'open', text: null }
}

/** A result can end in a period of its own, as in "6 p.m." */
const endSentence = (text: string): string =>
  text.endsWith('.') ? text : `${text}.`

const describeResponse = (
  spec: MessageLoopSpec,
  state: LoopState,
  locale: Locale,
): string => {
  const response = responseAt(spec, state)
  if (!response) return ''
  const calls = numberCalls(spec, state.step).map(({ tool, input, number }) =>
    say('call', locale, { tool, input, n: number }),
  )
  return say('response', locale, {
    n: state.step + 1,
    text: pick(response.text, locale),
    calls:
      calls.length > 0
        ? say('asks', locale, { calls: formatList(calls, locale) })
        : say('asksNothing', locale),
    reason: stopReason(response),
  })
}

export const viewCount = (state: LoopState, locale: Locale): string => {
  const n = countMessages(state)
  return n === 1 ? say('message', locale) : say('messages', locale, { n })
}

/** Everything the drawing shows, in the order the eye follows it. */
export const describeDrawing = (
  spec: MessageLoopSpec,
  state: LoopState,
  locale: Locale,
): string => {
  const results = numberCalls(spec, state.step - 1).map(({ number, result }) =>
    endSentence(
      say('tiedResult', locale, { n: number, result: pick(result, locale) }),
    ),
  )
  const { tone, text, chips } = viewSlot(spec, state, locale)
  const named = chips
    .filter(({ isMissing }) => isMissing)
    .map(({ number }) => say('callsOf', locale, { n: number }))
  const screen = viewScreen(spec, state, locale)
  return say('drawing', locale, {
    count: viewCount(state, locale),
    response: [...results, describeResponse(spec, state, locale)].join(' '),
    slot:
      tone === 'open'
        ? `${text}.`
        : say('slotSays', locale, {
            text: [formatList(named, locale), text].filter(Boolean).join(', '),
          }),
    screen:
      screen.text === null
        ? say('waits', locale)
        : say('sees', locale, { text: screen.text }),
  })
}

const explainMistake = (
  spec: MessageLoopSpec,
  state: LoopState,
  locale: Locale,
): string => {
  const response = responseAt(spec, state)
  const calls = numberCalls(spec, state.step)
  switch (state.tried.at(-1)) {
    case 'run':
      return say('readNothing', locale)
    case 'end':
      return say('readEarly', locale, {
        early: response?.early ? pick(response.early, locale) : '',
      })
    case 'cap':
      return say('readCap', locale, { tool: calls[0]?.tool ?? '' })
    case 'partial':
      return say('readMissing', locale, { n: calls[1]?.number ?? '' })
    case 'continue':
      return say(calls.length > 0 ? 'readRejected' : 'readAgain', locale)
    case undefined:
      return ''
  }
}

/** Whether the last choice was right, and why. */
export const readLoop = (
  spec: MessageLoopSpec,
  state: LoopState,
  locale: Locale,
): ReadingView => {
  if (state.tried.length > 0)
    return {
      tone: 'wrong',
      verdict: say('wrong', locale),
      text: explainMistake(spec, state, locale),
      news: null,
    }
  if (state.isDone)
    return {
      tone: 'right',
      verdict: say('right', locale),
      text: say('readEnd', locale),
      news: null,
    }
  if (state.step === 0)
    return {
      tone: 'open',
      verdict: null,
      text: say('readStart', locale),
      news: null,
    }
  const [call, other] = numberCalls(spec, state.step - 1)
  return {
    tone: 'right',
    verdict: say('right', locale),
    text: other
      ? say('readRunBoth', locale)
      : say('readRun', locale, { tool: call?.tool ?? '' }),
    news: describeResponse(spec, state, locale),
  }
}

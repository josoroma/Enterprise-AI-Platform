import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import type {
  LoopState,
  PlacedCall,
  PlacedRequest,
  PlacedRound,
  Scene,
  Sheet,
} from '@/lib/labs/message-loop/types'
import { numberCalls, stopReason } from '@/lib/labs/message-loop/utils'
import { round } from '@/lib/labs/numbers'
import type { MessageLoopSpec } from '@/lib/labs/message-loop/schema'
import { wrapLines } from '@/lib/labs/text'

/** The side of a chip with a number. */
export const CHIP = 16
/** The bars that stand for the text of a message in the list. */
export const BARS = 26
export const TAG = 24
const GAP = 8
const TURN = 6

/** How wide a letter of code is, for its size. JetBrains Mono has one width. */
const CODE_LETTER = 0.6
/** A letter of Figtree is narrower than this in a line of some length. */
const TEXT_LETTER = 0.5

/** Where the customer's question starts on the phone. */
export const PHONE_TOP = 35

const codeWidth = (text: string, { code }: Sheet): number =>
  text.length * CODE_LETTER * code.size

/** From a call down and to the left, with a round corner, to its result. */
const traceWire = (x: number, from: number, to: number, end: number): string =>
  `M${round(x)} ${from}V${to - TURN}q0 ${TURN} ${-TURN} ${TURN}H${round(end)}`

/** Where a result starts, after its kind and its chip. */
export const placeResult = (
  sheet: Sheet,
): { kindX: number; chipX: number; textX: number } => {
  const kindX = sheet.list.x + sheet.list.pad
  const chipX = sheet.hasKind
    ? kindX + codeWidth('tool_result', sheet) + 7
    : kindX
  return { kindX, chipX, textX: chipX + CHIP + 6 }
}

/** The chip of each call of a response in the list, from right to left. */
const placeCalls = (sheet: Sheet, tools: readonly string[]) => {
  const right = sheet.list.x + sheet.list.width - sheet.list.pad
  return tools.reduceRight<{ chips: number[]; left: number }>(
    ({ chips, left }, tool) => {
      const x = left - CHIP
      const name = sheet.hasTools ? codeWidth(tool, sheet) + 5 : 0
      return { chips: [x, ...chips], left: x - name - 7 }
    },
    { chips: [], left: right },
  )
}

/** The lines of the list before a response: the question, calls and results. */
const countRows = (spec: MessageLoopSpec, step: number): number =>
  spec.responses
    .slice(0, step)
    .reduce((rows, { calls }) => rows + 1 + calls.length, 1)

const placeRounds = (
  spec: MessageLoopSpec,
  { step, isDone }: LoopState,
  sheet: Sheet,
  locale: Locale,
): PlacedRound[] => {
  const { row, list } = sheet
  const rowY = (index: number) =>
    sheet.head.height + list.pad - 2 + index * row.pitch
  const { textX } = placeResult(sheet)
  return Array.from({ length: step }, (_, at) => {
    const first = countRows(spec, at)
    const listed = numberCalls(spec, at)
    const { chips, left } = placeCalls(
      sheet,
      listed.map(({ tool }) => tool),
    )
    const y = rowY(first)
    const calls = listed.map<PlacedCall>(({ number, tool, result }, index) => {
      const x = chips[index] ?? 0
      const resultY = rowY(first + 1 + index)
      const text = pick(result, locale)
      const end = textX + text.length * TEXT_LETTER * sheet.text.size + 6
      return {
        number,
        tool,
        result: text,
        x: round(x),
        resultY,
        wire: traceWire(
          x + CHIP / 2,
          y + (row.height + CHIP) / 2,
          resultY + row.height / 2,
          end,
        ),
      }
    })
    return {
      step: at,
      y,
      textX: round(left - BARS),
      calls,
      isLatest: at === step - 1 && !isDone,
    }
  })
}

/** The response in front of the reader, below the list. */
const placeResponse = (
  spec: MessageLoopSpec,
  step: number,
  sheet: Sheet,
  top: number,
  locale: Locale,
): { response: Scene['response']; slotY: number } => {
  const { card, text, code, list } = sheet
  const right = list.x + list.width
  const x = right - card.width
  const response = spec.responses[step]
  const lines = response
    ? wrapLines(pick(response.text, locale), card.letters, 3)
    : []
  const first = top + card.pad - 2 + lines.length * text.line + 8
  const placed = numberCalls(spec, step).reduce<{
    y: number
    requests: (Omit<PlacedRequest, 'wire'> & { middle: number })[]
  }>(
    ({ y, requests }, { number, tool, input }) => {
      const written = wrapLines(input, card.codeLetters, 2)
      return {
        y: y + CHIP + 2 + written.length * code.line + 6,
        requests: [
          ...requests,
          { number, tool, y, input: written, middle: y + CHIP / 2 },
        ],
      }
    },
    { y: first, requests: [] },
  )
  const bottom = round(placed.y + TAG / 2)
  const reason = `stop_reason: "${response ? stopReason(response) : ''}"`
  const width = round(codeWidth(reason, sheet) * 1.08 + 18)
  const slotY = bottom + TAG / 2 + GAP
  return {
    slotY,
    response: {
      step,
      x,
      y: top,
      height: bottom - top,
      lines,
      requests: placed.requests.map(({ middle, ...request }, index) => {
        // Each call has its own way down, outside the card.
        const way = x - 19 + index * 9
        return {
          ...request,
          wire: `M${x + card.pad - 3} ${middle}H${way + TURN}q${-TURN} 0 ${-TURN} ${TURN}V${slotY}`,
        }
      }),
      tag: {
        x: round(right - 12 - width),
        y: bottom - TAG / 2,
        width,
        text: reason,
      },
    },
  }
}

const placeList = (
  spec: MessageLoopSpec,
  step: number,
  sheet: Sheet,
  locale: Locale,
) => {
  const { head, list, row, text, card } = sheet
  const question = pick(spec.question, locale)
  const isOpen = step === 0
  const lines = wrapLines(
    question,
    isOpen ? card.letters : card.letters - 2,
    isOpen ? 3 : 1,
  )
  const height =
    2 * (list.pad - 2) +
    (isOpen
      ? lines.length * text.line
      : countRows(spec, step) * row.pitch - (row.pitch - row.height))
  return {
    panel: { y: head.height, height },
    question: { y: head.height + list.pad - 2, lines, isOpen },
  }
}

/** Everything at one moment, as tall as that moment needs. */
const layMoment = (
  spec: MessageLoopSpec,
  step: number,
  sheet: Sheet,
  locale: Locale,
) => {
  const list = placeList(spec, step, sheet, locale)
  const top = list.panel.y + list.panel.height + GAP + 2
  return { ...list, ...placeResponse(spec, step, sheet, top, locale) }
}

const screenHeight = ({ screen }: Sheet): number =>
  26 + screen.lines * screen.line + 8

/**
 * The drawing at one size. It is as tall from the start as its tallest moment,
 * so the buttons below it never move.
 */
export const layScene = (
  spec: MessageLoopSpec,
  state: LoopState,
  reply: string | null,
  sheet: Sheet,
  locale: Locale,
): Scene => {
  const { screen, slot, list } = sheet
  const bottom = Math.max(
    ...spec.responses.map(
      (_, at) => layMoment(spec, at, sheet, locale).slotY + slot.height,
    ),
  )
  const { slotY, ...moment } = layMoment(spec, state.step, sheet, locale)
  const middle = slotY + slot.height / 2
  const below = bottom + GAP + 6
  const asked = screen.isPhone
    ? wrapLines(pick(spec.question, locale), screen.letters, screen.lines)
    : []
  const bubble = screen.isPhone
    ? PHONE_TOP + asked.length * screen.line + 12 + GAP
    : below + 24
  const height = screen.isPhone ? bottom + 2 : below + screenHeight(sheet) + 1
  return {
    sheet,
    height,
    ...moment,
    rounds: placeRounds(spec, state, sheet, locale),
    slot: { y: slotY },
    screen: {
      x: 1,
      y: screen.isPhone ? 1 : below,
      height: screen.isPhone ? height - 2 : screenHeight(sheet),
      // Out of the program and up to the message it shows on the phone.
      arrow: screen.isPhone
        ? `M${list.x - 4} ${middle}h-8q${-TURN} 0 ${-TURN} ${-TURN}V${bubble + 18 + TURN}q0 ${-TURN} ${-TURN} ${-TURN}H${screen.width - 2}m6 -5l-6 5l6 5`
        : `M${list.x + 24} ${slotY + slot.height + 3}V${below - 4}m-5 -6l5 6l5 -6`,
      bubble,
      question: asked,
      reply:
        reply === null ? [] : wrapLines(reply, screen.letters, screen.lines),
    },
  }
}

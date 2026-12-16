import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { FRAMES, NOTHING_ON } from '@/lib/labs/context-window/constants'
import { drawWindow, layOut } from '@/lib/labs/context-window/drawing'
import type {
  Choices,
  Frame,
  WindowState,
} from '@/lib/labs/context-window/types'
import { everyChoice, startWindow } from '@/lib/labs/context-window/utils'
import { labSample } from '@/lib/testing/lab-sample'

const store = labSample('context-window', 'long-conversations')
const release = labSample('context-window', 'commands-and-skills')
const insurer = labSample('context-window', 'large-codebases')
const USES = [store, release, insurer]
const SIZES = Object.entries(FRAMES).map(([size, frame]) => ({ size, frame }))

const at = (turn: number, choices: Partial<Choices> = {}): WindowState => ({
  ...startWindow(),
  turn: turn - 1,
  choices: { ...NOTHING_ON, ...choices },
})

const numbers = (path: string) =>
  (path.match(/-?\d+(\.\d+)?/g) ?? []).map(Number)

/** Every state a reader can reach. */
const everyDrawing = (frame: Frame) =>
  USES.flatMap((spec) =>
    everyChoice(spec).flatMap((choices) =>
      spec.turns.flatMap((_, turn) =>
        LOCALES.map((locale) => ({
          spec,
          drawing: drawWindow(
            spec,
            frame,
            { ...startWindow(), turn, choices },
            locale,
          ),
        })),
      ),
    ),
  )

describe.each(SIZES)('drawWindow, $size', ({ frame }) => {
  it('keeps everything inside the drawing', () => {
    for (const { drawing } of everyDrawing(frame)) {
      for (const { blocks, over, ghost } of drawing.rows) {
        for (const { x, width } of blocks) {
          expect(x).toBeGreaterThanOrEqual(frame.left)
          expect(width).toBeGreaterThanOrEqual(0)
          expect(x + width).toBeLessThanOrEqual(frame.line + 0.02)
        }
        if (over) expect(over.x + over.width).toBeLessThanOrEqual(frame.width)
        if (ghost)
          expect(ghost.x + ghost.width).toBeLessThanOrEqual(frame.line + 0.02)
      }
      for (const { pin, end } of drawing.threads) {
        expect(pin.x - frame.pin).toBeGreaterThan(frame.left)
        expect(pin.x + frame.pin).toBeLessThan(frame.line)
        expect(end.y).toBeLessThan(drawing.height)
      }
      expect(JSON.stringify(drawing)).not.toMatch(/NaN|undefined|null,null/)
    }
  })

  it('gives a block the share of the window it takes', () => {
    const [row] = drawWindow(store, frame, at(1), 'en').rows
    const widthOf = (id: string) =>
      row?.blocks.find((block) => block.id === id)?.width ?? 0
    const window = frame.line - frame.left
    expect(widthOf('result-refund')).toBeCloseTo((window * 1900) / 6000, 1)
    expect(widthOf('tools')).toBeCloseTo((window * 650) / 6000, 1)
    expect(widthOf('summary')).toBe(0)
  })

  it('keeps the shape of a thread from one state to the next', () => {
    for (const spec of USES) {
      const shapes = new Map<string, Set<number>>()
      for (const choices of everyChoice(spec))
        for (const [turn] of spec.turns.entries())
          for (const { id, exact, vague } of drawWindow(
            spec,
            frame,
            { ...startWindow(), turn, choices },
            'en',
          ).threads)
            for (const path of [exact, vague])
              shapes.set(
                id,
                (shapes.get(id) ?? new Set()).add(numbers(path).length),
              )
      for (const lengths of shapes.values()) expect(lengths.size).toBe(1)
    }
  })

  it('leaves room for the name of a compaction', () => {
    for (const { drawing } of everyDrawing(frame))
      for (const { ghost } of drawing.rows)
        if (ghost)
          expect(
            ghost.isInside
              ? ghost.x + ghost.width
              : ghost.textX + ghost.text.length * frame.letter,
          ).toBeLessThanOrEqual(frame.line + 0.02)
  })

  it('sends every block down from where it was', () => {
    const { rows } = drawWindow(store, frame, at(2), 'en')
    const [first, second, third] = rows
    expect(third?.blocks).toEqual([])
    for (const { id, x, width } of first?.blocks ?? [])
      expect(second?.blocks.find((block) => block.id === id)?.from).toEqual({
        x,
        width,
      })
  })
})

describe('a thread', () => {
  const thread = (state: WindowState, letter: string, spec = store) =>
    drawWindow(spec, FRAMES.wide, state, 'en').threads.find(
      (item) => item.letter === letter,
    )

  it('starts when the fact is said', () => {
    expect(thread(at(2), 'B')).toBeUndefined()
    expect(thread(at(3), 'B')?.end.look).toBe('dot')
  })

  it('goes straight down while the history is whole', () => {
    const { pin, end } = thread(at(2), 'A') ?? {}
    expect(end?.x).toBe(pin?.x)
  })

  it('ends in a cross above the row that no longer has it', () => {
    const { rows } = drawWindow(store, FRAMES.wide, at(8), 'en')
    const lost = thread(at(8, { trim: true, history: 'sliding' }), 'A')
    expect(lost?.end.look).toBe('lost')
    expect(lost?.end.y).toBeGreaterThan(rows[1]?.y ?? 0)
    expect(lost?.end.y).toBeLessThan(rows[2]?.y ?? 0)
  })

  it('is dashed only where a summary is left', () => {
    const lengthOf = (path = '') => {
      const values = numbers(path)
      const ys = values.filter((_, index) => index % 2 === 1)
      return Math.max(...ys) - Math.min(...ys)
    }
    const whole = thread(at(2, { history: 'summary' }), 'A')
    expect(lengthOf(whole?.vague)).toBe(0)
    const short = thread(at(8, { trim: true, history: 'summary' }), 'A')
    expect(lengthOf(short?.exact)).toBeCloseTo(FRAMES.wide.pitch)
    expect(lengthOf(short?.vague)).toBeCloseTo(6 * FRAMES.wide.pitch)
    const kept = thread(at(8, { keep: true, history: 'summary' }), 'A')
    expect(lengthOf(kept?.vague)).toBe(0)
  })

  it('stops at the turn that uses the fact', () => {
    const { rows } = drawWindow(release, FRAMES.wide, at(6), 'en')
    const used = thread(at(6, { apart: true }), 'A', release)
    expect(used?.end.y).toBe((rows[3]?.y ?? 0) + FRAMES.wide.bar / 2)
  })
})

describe('the other window', () => {
  const apart = (turn: number, choices: Partial<Choices>) =>
    drawWindow(release, FRAMES.narrow, at(turn, choices), 'en').apart

  it('is empty until a turn uses it', () => {
    expect(apart(6, {})).toMatchObject({ isUsed: false, status: 'not used' })
    expect(apart(3, { apart: true })).toMatchObject({
      isUsed: false,
      status: 'from turn 4',
    })
    expect(apart(4, { apart: true })).toMatchObject({
      isUsed: true,
      status: 'returns 900',
    })
  })

  it('has the fact only when the argument says it', () => {
    expect(apart(4, { apart: true })?.pin?.isKnown).toBe(false)
    expect(apart(4, { apart: true, brief: true })?.pin?.isKnown).toBe(true)
  })

  it('is not there in a use without one', () => {
    expect(drawWindow(store, FRAMES.wide, at(1), 'en').apart).toBeNull()
  })
})

describe('layOut', () => {
  it('draws even the smallest block', () => {
    const [place] = layOut(
      FRAMES.narrow,
      40_000,
      [{ id: 'brief', kind: 'messages' }],
      [{ id: 'brief', kind: 'messages', tokens: 1, turn: null }],
    )
    expect(place?.width).toBeGreaterThan(1)
  })
})

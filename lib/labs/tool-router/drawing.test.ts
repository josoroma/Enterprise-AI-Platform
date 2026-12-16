import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { FRAMES } from '@/lib/labs/tool-router/constants'
import {
  drawBars,
  drawCable,
  layOut,
  placeTools,
  pullCable,
} from '@/lib/labs/tool-router/drawing'
import type { Frame, ToolShape } from '@/lib/labs/tool-router/types'
import {
  everyChoice,
  routesNow,
  startChoices,
} from '@/lib/labs/tool-router/utils'
import { labSample } from '@/lib/testing/lab-sample'

const library = labSample('tool-router', 'describing-tools')
const newspaper = labSample('tool-router', 'sharing-out-tools')

const SIZES = Object.entries(FRAMES) as [string, Frame][]

/** How wide a letter of the code font is, as a share of its size. */
const CODE_LETTER = 0.6

const numbersOf = (d: string) => (d.match(/-?[\d.]+/g) ?? []).map(Number)

describe.each(SIZES)('at the %s size', (_, frame) => {
  const boards = [library, newspaper].flatMap((spec) =>
    LOCALES.flatMap((locale) =>
      everyChoice(spec).map((choices) => ({
        spec,
        choices,
        board: layOut(spec, choices, frame, locale),
      })),
    ),
  )

  it('keeps every tool apart from the others and inside the drawing', () => {
    for (const { board } of boards) {
      const tools = [...board.tools].sort((a, b) => a.y - b.y)
      tools.forEach((tool, index) => {
        const next = tools[index + 1]
        expect(tool.height).toBeGreaterThan(16)
        expect(tool.y + tool.height).toBeLessThanOrEqual(
          next ? next.y : board.height,
        )
      })
      expect(tools[0]?.y).toBeGreaterThan(board.headY)
    }
  })

  it('has room for every name and every message', () => {
    for (const { board, spec } of boards) {
      for (const { name, isAlone } of board.tools)
        if (!isAlone)
          expect(
            frame.tool.pad + name.length * frame.tool.size * CODE_LETTER,
          ).toBeLessThanOrEqual(frame.tool.width)
      board.rows.forEach(({ lines }, index) => {
        const { es, en } = spec.messages[index]?.text ?? { es: '', en: '' }
        expect([es, en]).toContain(lines.join(' '))
        expect(lines.length * frame.text.line).toBeLessThanOrEqual(frame.row)
      })
    }
  })

  it('shows the whole rule', () => {
    for (const { board } of boards)
      expect(board.rule.lines.join(' ')).not.toContain('…')
  })

  it('ends each cable on the edge of its tool', () => {
    for (const { board, spec, choices } of boards) {
      const routes = routesNow(spec, choices)
      expect(board.cables).toHaveLength(routes.length)
      board.cables.forEach(({ to, end }, index) => {
        const tool = board.tools.find(({ id }) => id === to)
        expect(to).toBe(routes[index]?.to)
        expect(end.x).toBe(frame.tool.x)
        expect(end.y).toBeGreaterThan(tool?.y ?? Infinity)
        expect(end.y).toBeLessThan((tool?.y ?? 0) + (tool?.height ?? 0))
      })
    }
  })

  it('keeps its size whatever the reader chooses', () => {
    for (const spec of [library, newspaper]) {
      const heights = boards
        .filter((item) => item.spec === spec)
        .map(({ board }) => board.height)
      expect(new Set(heights).size).toBeLessThanOrEqual(LOCALES.length)
    }
  })
})

describe('a cable', () => {
  const [from, to, hook] = [
    { x: 100, y: 200 },
    { x: 300, y: 80 },
    { x: 180, y: 40 },
  ]

  it('has one shape free and pulled, so it can move between them', () => {
    const letters = (d: string) => d.replace(/[-\d. ]+/g, ' ')
    const [free, pulled] = [drawCable(from, to), pullCable(from, hook, to)]
    expect(letters(free)).toBe(letters(pulled))
    expect(numbersOf(free)).toHaveLength(numbersOf(pulled).length)
  })

  it('starts and ends where it should', () => {
    for (const d of [drawCable(from, to), pullCable(from, hook, to)]) {
      expect(numbersOf(d).slice(0, 2)).toEqual([100, 200])
      expect(numbersOf(d).slice(-2)).toEqual([300, 80])
    }
  })

  it('passes over the hook only when the rule pulls it', () => {
    expect(numbersOf(pullCable(from, hook, to)).slice(6, 8)).toEqual([180, 40])
    const board = layOut(library, startChoices(library), FRAMES.wide, 'es')
    const passes = board.cables.map(({ d }) => numbersOf(d)[7] === board.hook.y)
    expect(passes).toEqual([true, false, true, false, false, false])
  })
})

describe('drawBars', () => {
  it('turns a longer description into more lines, up to four', () => {
    expect(drawBars(undefined)).toEqual([])
    expect(drawBars('Busca libros.')).toHaveLength(1)
    expect(drawBars('Busca libros.')[0]).toBeLessThan(0.4)
    expect(drawBars('a'.repeat(100))).toHaveLength(3)
    expect(drawBars('a'.repeat(900))).toEqual([1, 1, 1, 1])
  })
})

describe('placeTools', () => {
  it('leaves a line for the heading of the other agents’ tools', () => {
    const tool = (id: string, isForeign: boolean): ToolShape => ({
      id,
      name: id,
      letter: undefined,
      bars: [],
      isAlone: false,
      isForeign,
      y: 0,
      height: 0,
    })
    const { tools, foreignY } = placeTools(
      [tool('web', true), tool('write', false)],
      0,
      100,
    )
    expect(tools.map(({ id }) => id)).toEqual(['write', 'web'])
    const [write, web] = tools
    expect(foreignY).toBeGreaterThan((write?.y ?? 0) + (write?.height ?? 0))
    expect(foreignY).toBeLessThan(web?.y ?? 0)
    expect(placeTools([tool('write', false)], 0, 100).foreignY).toBeNull()
  })
})

import { describe, expect, it } from 'vitest'

import { FRAMES } from '@/lib/labs/code-explorer/constants'
import { drawExplorer } from '@/lib/labs/code-explorer/drawing'
import { bestRun } from '@/lib/labs/code-explorer/issues'
import type { Drawing } from '@/lib/labs/code-explorer/types'
import {
  answerCallers,
  EVERY_FILE,
  nextStep,
  runTool,
  startExplorer,
} from '@/lib/labs/code-explorer/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('code-explorer', 'built-in-tools')
const start = startExplorer(spec)
const searched = runTool(spec, start, 'grep', 'serviceFee')
const early = answerCallers(spec, nextStep(spec, searched))
const opened = runTool(spec, start, 'read', EVERY_FILE)
const twice = runTool(spec, opened, 'read', EVERY_FILE)

const looks = ({ rows }: Drawing, path: string) =>
  rows
    .find((row) => row.path === path)
    ?.bars.filter(({ look }) => look !== 'unseen')
    .map(({ at, look }) => [at, look])

const marks = ({ rows }: Drawing) =>
  rows.flatMap(({ name, mark }) => (mark ? [[name, mark]] : []))

describe.each(Object.entries(FRAMES))('the %s drawing', (_, frame) => {
  it.each([
    ['at the start', start],
    ['after a search', searched],
    ['after opening everything twice', twice],
    ['with the job done', bestRun(spec)],
  ])('stays inside its box %s', (_, state) => {
    const { rows, meter, height } = drawExplorer(spec, state, frame)
    for (const { bars, page, nameWidth, y } of rows) {
      expect(frame.name + nameWidth).toBeLessThan(page.x)
      expect(page.x + page.width).toBeLessThanOrEqual(frame.width)
      for (const bar of bars) {
        expect(bar.x + bar.width).toBeLessThanOrEqual(page.x + page.width)
        expect(bar.y).toBeGreaterThanOrEqual(y - frame.row / 2)
        expect(bar.y + bar.height).toBeLessThanOrEqual(y + frame.row / 2)
        expect(bar.height).toBeGreaterThan(0)
      }
    }
    for (const { x, width } of meter.segments) {
      expect(width).toBeGreaterThan(0)
      expect(x + width).toBeLessThanOrEqual(frame.width)
    }
    expect(rows.at(-1)?.y).toBeLessThan(meter.y)
    expect(meter.y + meter.height).toBeLessThan(height)
  })

  it('keeps the rows apart, and folders further apart', () => {
    const { rows } = drawExplorer(spec, start, frame)
    rows.slice(1).forEach((row, index) => {
      const before = rows[index]
      const isSameFolder = before?.folder === row.folder
      expect(row.y - (before?.y ?? 0)).toBeCloseTo(
        isSameFolder ? frame.row : frame.row + frame.gap,
      )
    })
  })

  it('lights the lines a search gave, and no others', () => {
    const drawing = drawExplorer(spec, searched, frame)
    expect(looks(drawing, 'src/pricing/amounts.ts')).toEqual([[5, 'new']])
    expect(looks(drawing, 'src/sales/cart.ts')).toEqual([])
    const next = runTool(spec, searched, 'glob', 'src/pricing/*')
    const after = drawExplorer(spec, next, frame)
    expect(looks(after, 'src/pricing/amounts.ts')).toEqual([[5, 'seen']])
    expect(after.rows.filter(({ isNew }) => isNew)).toHaveLength(3)
  })

  it('checks the file of the answer, and crosses the ones left out', () => {
    expect(marks(drawExplorer(spec, start, frame))).toEqual([])
    expect(marks(drawExplorer(spec, searched, frame))).toEqual([
      ['amounts.ts', 'right'],
    ])
    expect(marks(drawExplorer(spec, early, frame))).toEqual([
      ['receipt.ts', 'wrong'],
      ['cart.ts', 'wrong'],
      ['groups.ts', 'wrong'],
      ['refunds.ts', 'right'],
    ])
  })

  it('shows where an edit ran into two lines', () => {
    const ready = nextStep(spec, answerCallers(spec, nextStep(spec, opened)))
    const failed = runTool(spec, ready, 'edit', 'line')
    const drawing = drawExplorer(spec, failed, frame)
    expect(
      looks(drawing, 'src/pricing/amounts.ts')?.filter(
        ([, look]) => look === 'clash',
      ),
    ).toEqual([
      [6, 'clash'],
      [11, 'clash'],
    ])
    expect(marks(drawing)).toEqual([['amounts.ts', 'wrong']])
  })

  it('fills the context as the calls add up', () => {
    const end = (drawing: Drawing) => {
      const last = drawing.meter.segments.at(-1)
      return last ? last.x + last.width : 0
    }
    expect(end(drawExplorer(spec, start, frame))).toBe(0)
    const little = drawExplorer(spec, searched, frame)
    expect(end(little)).toBeLessThan(little.meter.limit)
    expect(end(drawExplorer(spec, opened, frame))).toBeCloseTo(frame.width)
  })

  it('sends each opened file to its own place in the context', () => {
    const { rows, meter } = drawExplorer(spec, opened, frame)
    const targets = rows.map(({ drop }) => drop?.to)
    expect(new Set(targets).size).toBe(rows.length)
    expect(targets[0]).toContain(`M${meter.segments[0]?.x} ${meter.y}`)
  })
})

import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { FRAMES } from '@/lib/labs/session-tree/constants'
import { pageX, placeRows, traceLink } from '@/lib/labs/session-tree/drawing'
import type { Answer, PageView } from '@/lib/labs/session-tree/types'
import { everyAnswer, startTree } from '@/lib/labs/session-tree/utils'
import {
  readTree,
  tellVerdict,
  viewCommand,
  viewTree,
} from '@/lib/labs/session-tree/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('session-tree', 'resuming-and-forking')

const inCase = (caseId: string, way?: Answer['way'], isTold = false) => ({
  ...startTree(spec),
  caseId,
  answers: way ? { [caseId]: { way, isTold } } : {},
})

const count = (pages: readonly PageView[] = [], what: keyof PageView) =>
  pages.filter((page) => page[what]).length

describe('viewTree', () => {
  it('compares what the session read with the disk before any answer', () => {
    const { past, disk, next } = viewTree(spec, inCase('teammate'), 'en')
    expect(past).toHaveLength(1)
    expect(count(past[0]?.pages, 'isNew')).toBe(0)
    expect(count(disk.pages, 'isNew')).toBe(2)
    expect(next.map(({ link }) => link)).toEqual(['open'])
  })

  it('crosses out what a session still believes, until it is told', () => {
    const pages = (isTold: boolean) =>
      viewTree(spec, inCase('teammate', 'resume', isTold), 'en').next[0]?.pages
    expect(count(pages(false), 'isOld')).toBe(2)
    expect(count(pages(false), 'isRead')).toBe(0)
    expect(count(pages(true), 'isOld')).toBe(0)
    expect(count(pages(true), 'isRead')).toBe(2)
    expect(count(pages(true), 'hasOld')).toBe(2)
  })

  it('gives a fork the same history, its mistakes included', () => {
    const { next } = viewTree(spec, inCase('rewrite', 'fork'), 'en')
    expect(next.map(({ link }) => link)).toEqual(['trunk', 'branch'])
    expect(next[1]?.pages).toEqual(next[0]?.pages)
    expect(count(next[1]?.pages, 'isOld')).toBe(10)
  })

  it('keeps two ideas apart in a fork and together in one session', () => {
    const letters = (way: Answer['way']) =>
      viewTree(spec, inCase('two-fixes', way), 'en').next.map(
        (row) => row.letters,
      )
    expect(letters('resume')).toEqual([['A', 'B']])
    expect(letters('fork')).toEqual([['A'], ['B']])
    expect(letters('fresh')).toEqual([['A'], ['B']])
  })

  it('shows on disk what the fork changed, and not in the original', () => {
    const { past, disk } = viewTree(spec, inCase('after-fork'), 'en')
    expect(past[1]?.pages).toEqual(disk.pages)
    expect(count(past[0]?.pages, 'isNew')).toBe(0)
  })

  it('reads every file as it is today in a new session', () => {
    const { next, disk } = viewTree(spec, inCase('rewrite', 'fresh'), 'en')
    expect(count(next[0]?.pages, 'isRead')).toBe(12)
    expect(next[0]?.pages.map(({ isNew }) => isNew)).toEqual(
      disk.pages.map(({ isNew }) => isNew),
    )
  })
})

describe('viewCommand', () => {
  it('writes the command of each way to go on', () => {
    const write = (...state: Parameters<typeof inCase>) =>
      viewCommand(spec, inCase(...state), 'en')
    expect(write('teammate', 'resume').commands).toEqual([
      'claude --resume slow-report',
    ])
    expect(write('teammate', 'resume').message).toBeNull()
    expect(write('teammate', 'resume', true).message).toBe(
      'stock.sql and export.py changed. Read them again.',
    )
    expect(write('rewrite', 'resume', true).message).toBe(
      'report.py, stock.sql and 8 more changed. Read them again.',
    )
    expect(write('two-fixes', 'fork').commands).toEqual([
      'claude --resume slow-report --fork-session',
    ])
    expect(write('two-fixes', 'fresh').commands).toEqual([
      'claude -n slow-report-2',
      'claude -n slow-report-3',
    ])
    expect(write('rewrite', 'fresh').message).toBe(spec.summary.en)
  })
})

describe.each(LOCALES)('the words in %s', (locale) => {
  it('fills every slot in every state', () => {
    for (const item of spec.cases)
      for (const answer of [undefined, ...everyAnswer(item)]) {
        const state = inCase(item.id, answer?.way, answer?.isTold)
        const { past, disk, next, description } = viewTree(spec, state, locale)
        const words = [
          description,
          disk.note,
          readTree(spec, state, locale),
          tellVerdict(spec, state, locale) ?? '',
          viewCommand(spec, state, locale).message ?? '',
          ...[...past, ...next].flatMap(({ label, note }) => [label, note]),
        ]
        expect(words.join(' ')).not.toMatch(/[{}]|undefined/)
      }
  })
})

describe.each(Object.entries(FRAMES))('the %s drawing', (_, frame) => {
  it('keeps every row apart and inside', () => {
    for (const pastRows of [1, 2]) {
      const { past, disk, next, height } = placeRows(frame, pastRows)
      const rows = [...past, disk, ...next]
      expect(past).toHaveLength(pastRows)
      rows.slice(1).forEach((y, index) => {
        const space = y - (rows[index] ?? 0) - frame.page.height
        expect(space).toBeGreaterThan(frame.fontSize * 1.5)
      })
      expect(next[1] + frame.page.height / 2).toBeLessThan(height)
    }
  })

  it('puts the same file in the same column, and the last one at the end', () => {
    expect(pageX(frame, 0, 12)).toBe(frame.page.x)
    expect(pageX(frame, 11, 12) + frame.page.width).toBeCloseTo(frame.right)
    expect(pageX(frame, 1, 12) - frame.page.x).toBeGreaterThan(frame.page.width)
  })

  it('leaves the trunk only for a branch or a new session', () => {
    const [trunk, side] = frame.lanes
    const trace = (link: Parameters<typeof traceLink>[1]['link']) =>
      traceLink(frame, { link, from: 10, y: 200 })
    expect(trace('start')).toBe('')
    expect(trace('trunk')).toBe(`M${trunk} 10V200`)
    expect(trace('branch')).toContain(`${side} `)
    expect(trace('summary')).toMatch(new RegExp(`${side} 200$`))
  })
})

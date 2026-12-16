import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { FRAMES } from '@/lib/labs/code-explorer/constants'
import { drawExplorer } from '@/lib/labs/code-explorer/drawing'
import { bestRun } from '@/lib/labs/code-explorer/issues'
import {
  describeContext,
  describeDrawing,
  describeGoal,
  describeOutcome,
  viewResult,
} from '@/lib/labs/code-explorer/texts'
import type { ExplorerState } from '@/lib/labs/code-explorer/types'
import {
  answerCallers,
  EVERY_FILE,
  nextStep,
  runTool,
  startExplorer,
} from '@/lib/labs/code-explorer/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('code-explorer', 'built-in-tools')

/** Everything the reader can do from a state. */
const movesFrom = (state: ExplorerState): ExplorerState[] => [
  ...spec.globs.map(({ text }) => runTool(spec, state, 'glob', text)),
  ...spec.greps.map(({ text }) => runTool(spec, state, 'grep', text)),
  ...[...state.found, EVERY_FILE].map((path) =>
    runTool(spec, state, 'read', path),
  ),
  ...['line', 'every', 'function'].map((id) =>
    runTool(spec, state, 'edit', id),
  ),
  answerCallers(spec, state),
  nextStep(spec, state),
]

/** Every state two moves away from each step of the job done well. */
const reachable = () => {
  const found = runTool(spec, startExplorer(spec), 'grep', 'serviceFee')
  const traced = answerCallers(
    spec,
    runTool(spec, nextStep(spec, found), 'grep', 'bookingFee'),
  )
  const read = runTool(
    spec,
    nextStep(spec, traced),
    'read',
    'src/pricing/amounts.ts',
  )
  const changed = runTool(spec, read, 'edit', 'function')
  return [startExplorer(spec), found, traced, read, changed, bestRun(spec)]
    .flatMap((state) => [state, ...movesFrom(state)])
    .flatMap((state) => [state, ...movesFrom(state)])
}

describe.each(LOCALES)('the sentences in %s', (locale) => {
  it('are whole wherever the reader goes', () => {
    for (const state of reachable()) {
      const drawing = drawExplorer(spec, state, FRAMES.narrow)
      const { text } = describeOutcome(spec, state, locale)
      const goal = describeGoal(spec, state, locale)
      expect(text.length).toBeGreaterThan(15)
      expect(text.length).toBeLessThan(240)
      const result = viewResult(spec, state, locale)
      const all = [
        text,
        goal.text,
        goal.hint,
        describeContext(spec, state, locale),
        describeDrawing(spec, state, drawing, locale),
        result?.name ?? '',
        result?.added ?? '',
      ]
        .filter((part) => part !== '')
        .join(' ')
      expect(all).not.toMatch(/\{\w+\}|undefined|NaN| {2}| [.,]/)
      expect(all).not.toMatch(/\b1 (archivos|files|líneas|lines|calls)\b/)
    }
  })

  it('say the number of the goal, reached or not', () => {
    expect(describeGoal(spec, startExplorer(spec), locale)).toMatchObject({
      reached: false,
      text: expect.stringContaining('550'),
    })
    const met = describeGoal(spec, bestRun(spec), locale)
    expect(met.reached).toBe(true)
    expect(met.text).toContain('395')
    expect(met.text).toContain('2,223')
    expect(met.text).toContain('5.6')
  })
})

describe('viewResult', () => {
  it('shows a call as code, with what it looked for marked', () => {
    const state = runTool(spec, startExplorer(spec), 'grep', 'deliveryFee')
    const result = viewResult(spec, state, 'en')
    expect(result?.name).toBe('Grep(pattern: "deliveryFee")')
    for (const { pieces } of result?.rows ?? [])
      expect(pieces.some(({ isMatch }) => isMatch)).toBe(true)
  })

  it('sums up what opening everything returned', () => {
    const state = runTool(spec, startExplorer(spec), 'read', EVERY_FILE)
    const result = viewResult(spec, state, 'en')
    expect(result?.name).toBe('Read × 12')
    expect(result?.rows).toHaveLength(12)
    expect(result?.added).toBe('+2,223 tokens')
  })
})

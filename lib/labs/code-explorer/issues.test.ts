import { describe, expect, it } from 'vitest'

import {
  bestRun,
  codeExplorerIssues,
  worstRun,
} from '@/lib/labs/code-explorer/issues'
import { costOfAll, tokensOf } from '@/lib/labs/code-explorer/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('code-explorer', 'built-in-tools')

describe('codeExplorerIssues', () => {
  it('accepts the settings of the lesson', () => {
    expect(codeExplorerIssues(spec)).toEqual([])
  })

  /** The lesson and its notes quote these. */
  it('has the costs the lesson can quote', () => {
    expect(bestRun(spec).spent).toEqual([80, 134, 149, 13, 19])
    expect(tokensOf(bestRun(spec))).toBe(395)
    expect(costOfAll(spec.files)).toBe(2223)
    expect(tokensOf(worstRun(spec))).toBe(2236)
  })

  it('reports a limit nobody can meet, and one that says nothing', () => {
    expect(codeExplorerIssues({ ...spec, limit: 300 })).toEqual([
      'Searching first does the job in time',
    ])
    expect(codeExplorerIssues({ ...spec, limit: 2500 })).toEqual([
      'Opening every file costs at least 4 times the limit',
    ])
  })

  it('reports a program with no second name to follow', () => {
    const files = spec.files.map((file) => ({
      ...file,
      code: file.code.map((line) =>
        line.replace('serviceFee as bookingFee', 'serviceFee'),
      ),
    }))
    expect(codeExplorerIssues({ ...spec, files })).toEqual([
      'A file exports the function again with its other name',
    ])
  })

  it('reports a text that is there once, so no edit fails', () => {
    const files = spec.files.map((file) => ({
      ...file,
      code: file.code.map((line, at) =>
        file.path === 'src/pricing/amounts.ts' && at === 11
          ? '  const rate = 0.07'
          : line,
      ),
    }))
    expect(codeExplorerIssues({ ...spec, files })).toEqual([
      'The text of some edit is there more than once, so it fails',
    ])
  })
})

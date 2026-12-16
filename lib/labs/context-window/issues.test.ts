import { describe, expect, it } from 'vitest'

import { contextWindowIssues } from '@/lib/labs/context-window/issues'
import { labSample } from '@/lib/testing/lab-sample'

const USES = ['long-conversations', 'commands-and-skills', 'large-codebases']

describe('contextWindowIssues', () => {
  it.each(USES)('finds nothing wrong in %s', (lesson) => {
    expect(contextWindowIssues(labSample('context-window', lesson))).toEqual([])
  })

  it('rejects a window in which everything fits', () => {
    const spec = labSample('context-window', 'long-conversations')
    const issues = contextWindowIssues({ ...spec, capacity: 60_000 })
    expect(issues).toContain(
      'With nothing chosen, the window fills after the first turn',
    )
    expect(issues).toContain('With nothing chosen, the challenge is not met')
  })

  it('rejects a control nobody needs', () => {
    const spec = labSample('context-window', 'large-codebases')
    expect(contextWindowIssues({ ...spec, capacity: 55_000 })).not.toEqual([])
  })

  it('rejects a separate window that is too small', () => {
    const spec = labSample('context-window', 'commands-and-skills')
    const { apart } = spec
    if (!apart) throw new Error('This use has a separate window')
    expect(
      contextWindowIssues({ ...spec, apart: { ...apart, own: 30_000 } }),
    ).toContain(
      'Compacting is enough for a request to fit, and the other window too',
    )
  })
})

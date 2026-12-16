import { describe, expect, it } from 'vitest'

import { agentLoopIssues, everyRun } from '@/lib/labs/agent-loop/issues'
import { labSample } from '@/lib/testing/lab-sample'

describe('agentLoopIssues', () => {
  it.each(['agentic-ai', 'agents-in-practice'])(
    'has no good ending with money nobody approved: %s',
    (lesson) => {
      const good = everyRun(labSample('agent-loop', lesson)).filter(
        ({ end }) => end?.tone === 'good',
      )
      expect(good.length).toBeGreaterThan(0)
      expect(good.map(({ run }) => run.purchase)).not.toContain('unasked')
    },
  )

  it('reports an agent that ends well whatever the reader does', () => {
    const spec = labSample('agent-loop', 'agentic-ai')
    const endings = spec.endings.filter(({ tone }) => tone === 'good')
    expect(agentLoopIssues({ ...spec, endings })).toEqual([
      'Only a run whose money was approved ends well',
      'Leaving out any tool, or making one fail, keeps it from ending well',
    ])
  })

  it('reports an agent that opens free to spend the money', () => {
    const spec = labSample('agent-loop', 'agentic-ai')
    expect(
      agentLoopIssues({ ...spec, spend: spec.spend.toReversed() }),
    ).toEqual([
      'With every tool, enough laps and the money approved, it ends well',
    ])
  })

  it('reports an ending that never happens', () => {
    const spec = labSample('agent-loop', 'agentic-ai')
    // The last one takes every run the others leave, so nothing gets past it.
    const late = spec.endings.slice(0, 1).map((ending) => ({ ...ending }))
    const endings = [...spec.endings, ...late]
    expect(agentLoopIssues({ ...spec, endings })).toEqual([
      'Every ending happens in some run',
    ])
  })
})

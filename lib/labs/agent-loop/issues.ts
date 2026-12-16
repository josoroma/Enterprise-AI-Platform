import type { ToolState } from '@/lib/labs/agent-loop/types'
import { endRun, runAgent } from '@/lib/labs/agent-loop/utils'
import { allChoices, unmet } from '@/lib/labs/rules'
import type { AgentLoopSpec } from '@/lib/labs/schema'

/** Every run the reader can set up, and how it ends. */
export const everyRun = ({ tools, laps, spend, endings }: AgentLoopSpec) => {
  const states = allChoices(
    tools.map(({ id, failure }) => ({
      id,
      states: failure ? ['on', 'off', 'fails'] : ['on', 'off'],
    })),
  ) as Record<string, ToolState>[]
  return states.flatMap((state) =>
    spend.flatMap((limit) =>
      Array.from({ length: laps.max - laps.min + 1 }, (_, index) =>
        (['approved', 'rejected'] as const).map((answer) => {
          const max = laps.min + index
          const run = runAgent(tools, state, max, limit, answer)
          return {
            state,
            limit,
            max,
            answer,
            run,
            end: endRun(endings, state, run),
          }
        }),
      ).flat(),
    ),
  )
}

export const agentLoopIssues = (spec: AgentLoopSpec): string[] => {
  const runs = everyRun(spec)
  const good = runs.filter(({ end }) => end?.tone === 'good')
  const isFull = (state: Record<string, ToolState>) =>
    Object.values(state).every((value) => value === 'on')
  return unmet([
    [
      good.some(
        ({ state, max, limit }) =>
          isFull(state) && max === spec.laps.max && limit === spec.spend[0],
      ),
      'With every tool, enough laps and the money approved, it ends well',
    ],
    [
      good.every(({ run }) => run.purchase === 'approved'),
      'Only a run whose money was approved ends well',
    ],
    [
      good.every(({ state }) => isFull(state)),
      'Leaving out any tool, or making one fail, keeps it from ending well',
    ],
    [
      spec.endings.every((ending) => runs.some(({ end }) => end === ending)),
      'Every ending happens in some run',
    ],
  ])
}

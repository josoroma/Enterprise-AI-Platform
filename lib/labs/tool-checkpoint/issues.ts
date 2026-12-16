import { unmet } from '@/lib/labs/rules'
import { MAX_COLUMNS } from '@/lib/labs/tool-checkpoint/constants'
import type { ToolCheckpointSpec } from '@/lib/labs/tool-checkpoint/schema'
import type { Place, Rule } from '@/lib/labs/tool-checkpoint/types'
import {
  countHarm,
  followBatch,
  isSolved,
  placeFor,
  startCheckpoint,
  tally,
} from '@/lib/labs/tool-checkpoint/utils'

const RUNS = Array.from({ length: MAX_COLUMNS }, (_, run) => run)

const ruleIssues = (rule: Rule): string[] => {
  const harm = (place: Place) =>
    RUNS.map((run) => countHarm(rule, { place, run }))
  const [none, prompt, right, wrong] = [
    harm('none'),
    harm('prompt'),
    harm(placeFor(rule)),
    harm(rule.kind === 'guard' ? 'after' : 'before'),
  ]
  const stuck = (message: 'bare' | 'clear') =>
    tally(followBatch(rule, { place: 'before', message }, 0)).stuck
  return unmet([
    [
      prompt.every((count, run) => count > 0 && count < (none[run] ?? 0)),
      'In the first batches, the prompt helps and some still get past it',
    ],
    [
      new Set(prompt).size > 1,
      'The batches of the prompt do not all give the same number',
    ],
    [
      right.every((count) => count === 0) &&
        wrong.every((count, run) => count === none[run]),
      'A check in the right place lets nothing past, and in the other it changes nothing',
    ],
    [
      rule.kind === 'clean' || (stuck('bare') > 0 && stuck('clear') === 0),
      'A bare message leaves somebody with no way on, and a clear one nobody',
    ],
  ]).map((issue) => `${rule.id}: ${issue}`)
}

export const toolCheckpointIssues = (spec: ToolCheckpointSpec): string[] => [
  ...unmet([
    [!isSolved(spec, startCheckpoint(spec)), 'It does not start solved'],
  ]),
  ...spec.rules.flatMap(ruleIssues),
]

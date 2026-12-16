import type { CommandRunSpec } from '@/lib/labs/command-run/schema'
import {
  servesAll,
  findSolutions,
  startChoices,
} from '@/lib/labs/command-run/utils'
import { OFF } from '@/lib/labs/constants'
import { unmet } from '@/lib/labs/rules'

export const commandRunIssues = (spec: CommandRunSpec): string[] => {
  const found = findSolutions(spec)
  const [solution] = found
  const start = startChoices(spec)
  return unmet([
    [
      !servesAll(spec, start),
      'The command the lab opens with does not serve the three runs',
    ],
    [
      found.length === 1,
      'One command makes the three runs end well, and no other does',
    ],
    [
      spec.problems.every(
        ({ id }) => solution?.[id] !== OFF && solution?.[id] !== start[id],
      ),
      'Each part of the command opens with its problem to solve',
    ],
  ])
}

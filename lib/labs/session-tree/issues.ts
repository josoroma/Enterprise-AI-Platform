import { unmet } from '@/lib/labs/rules'
import type { SessionTreeSpec } from '@/lib/labs/session-tree/schema'
import type { Way } from '@/lib/labs/session-tree/types'
import { costOf, everyAnswer } from '@/lib/labs/session-tree/utils'

const WAYS: readonly Way[] = ['resume', 'fork', 'fresh']

export const sessionTreeIssues = (spec: SessionTreeSpec): string[] => {
  const right = spec.cases.map((item) => ({
    id: item.id,
    answers: everyAnswer(item).filter(
      (answer) => costOf(spec, item, answer) === null,
    ),
  }))
  const isRightSomewhere = (way: Way) =>
    right.some(({ answers }) => answers.some((answer) => answer.way === way))
  return unmet([
    ...right.map(
      ({ id, answers }) =>
        [answers.length === 1, `${id}: one way to go on is right`] as const,
    ),
    ...WAYS.map(
      (way) =>
        [
          isRightSomewhere(way),
          `${way}: it is right in some situation`,
        ] as const,
    ),
    [
      right.some(({ answers }) => answers.some(({ isTold }) => isTold)),
      'In some situation the session has to know what changed',
    ],
  ])
}

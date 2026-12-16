import type { SessionTreeSpec } from '@/lib/labs/session-tree/schema'
import type {
  Answer,
  Cost,
  End,
  Situation,
  TreeState,
} from '@/lib/labs/session-tree/types'

export const startTree = ({ cases }: SessionTreeSpec): TreeState => ({
  caseId: cases[0]?.id ?? '',
  answers: {},
  solved: [],
})

export const currentCase = (
  { cases }: SessionTreeSpec,
  { caseId }: TreeState,
): Situation => {
  const found = cases.find(({ id }) => id === caseId) ?? cases[0]
  if (!found) throw new Error('The lab has no situations')
  return found
}

export const currentAnswer = ({ answers, caseId }: TreeState): Answer | null =>
  answers[caseId] ?? null

/**
 * What a way to go on costs. Forking is for two ideas. With one, what counts is
 * how much of what the session read is still true: more than half is worth
 * keeping, and then whoever resumes it says what changed.
 */
export const costOf = (
  { files }: Pick<SessionTreeSpec, 'files'>,
  { changed, compares = false }: Situation,
  { way, isTold }: Answer,
): Cost => {
  const isMostlyOld = changed.length * 2 > files.length
  if (way === 'fresh') return isMostlyOld ? null : 'twice'
  if (way === 'fork') {
    if (changed.length > 0) return 'stale'
    return compares ? null : 'extra'
  }
  if (compares) return 'mixed'
  if (changed.length === 0) return null
  if (!isTold) return 'stale'
  return isMostlyOld ? 'clutter' : null
}

export const endOf = ({ ends }: Situation, { way, isTold }: Answer): End =>
  way === 'resume' && isTold ? (ends.told ?? ends.resume) : ends[way]

/** Every way to go on. There is something to tell only when files changed. */
export const everyAnswer = ({ changed }: Situation): Answer[] => [
  { way: 'resume', isTold: false },
  ...(changed.length > 0 ? [{ way: 'resume', isTold: true } as const] : []),
  { way: 'fork', isTold: false },
  { way: 'fresh', isTold: false },
]

export const openCase = (state: TreeState, caseId: string): TreeState => ({
  ...state,
  caseId,
})

export const answerCase = (
  spec: SessionTreeSpec,
  state: TreeState,
  answer: Answer,
): TreeState => {
  const item = currentCase(spec, state)
  const isRight = costOf(spec, item, answer) === null
  return {
    ...state,
    answers: { ...state.answers, [item.id]: answer },
    solved:
      isRight && !state.solved.includes(item.id)
        ? [...state.solved, item.id]
        : state.solved,
  }
}

export const isFinished = (
  { cases }: SessionTreeSpec,
  { solved }: TreeState,
): boolean => cases.every(({ id }) => solved.includes(id))

import { START } from '@/lib/labs/rag-path/constants'
import { everySetup, pickAnswer } from '@/lib/labs/rag-path/utils'
import { unmet } from '@/lib/labs/rules'
import type { RagPathSpec } from '@/lib/labs/schema'

export const ragPathIssues = ({
  documents,
  questions,
}: RagPathSpec): string[] => {
  const [first] = questions
  const tries = first ? everySetup(documents, first) : []
  const right = tries.filter(({ result }) => result === 'right')
  return unmet([
    [
      first !== undefined && pickAnswer(first.answers, [])?.result !== 'right',
      'The first question cannot be answered with nothing found',
    ],
    [
      right.length > 0 &&
        right.every(({ isSynced }) => isSynced !== START.isSynced),
      'The first question is only answered right with the late document',
    ],
    [
      new Set(right.map(({ size }) => size)).size > 1,
      'Some ways to get it right send more text to the model than others',
    ],
  ])
}

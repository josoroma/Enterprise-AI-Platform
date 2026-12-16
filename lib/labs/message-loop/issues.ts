import type { MessageLoopSpec } from '@/lib/labs/message-loop/schema'
import {
  decide,
  listMoves,
  rightMove,
  startLoop,
} from '@/lib/labs/message-loop/utils'
import { unmet } from '@/lib/labs/rules'

export const messageLoopIssues = (spec: MessageLoopSpec): string[] => {
  const { responses } = spec
  const moves = [...new Set(responses.flatMap(listMoves))]
  return unmet([
    [
      responses.reduce(
        (state, response) => decide(spec, state, rightMove(response)),
        startLoop(),
      ).isDone,
      'Following `stop_reason` takes the answer to the customer',
    ],
    [
      moves.every(
        (move) =>
          !responses.reduce((state) => decide(spec, state, move), startLoop())
            .isDone,
      ),
      'Nobody gets there with the same button every time',
    ],
  ])
}

import type {
  ListedCall,
  LoopState,
  Move,
  StopReason,
} from '@/lib/labs/message-loop/types'
import type { MessageLoopSpec } from '@/lib/labs/message-loop/schema'

type Response = MessageLoopSpec['responses'][number]

export const stopReason = ({ calls }: Response): StopReason =>
  calls.length > 0 ? 'tool_use' : 'end_turn'

/** The one rule of the loop. Nothing else in a response decides it. */
export const rightMove = (response: Response): Move =>
  stopReason(response) === 'tool_use' ? 'run' : 'end'

/** In the same order every time, so the place of a button says nothing. */
export const listMoves = ({ slip }: Response): Move[] => ['run', 'end', slip]

export const startLoop = (): LoopState => ({
  step: 0,
  tried: [],
  isDone: false,
})

export const responseAt = (
  { responses }: MessageLoopSpec,
  { step }: LoopState,
): Response | undefined => responses[step]

/**
 * A mistake changes nothing in the list, so it can be tried again. The last one
 * is the one the drawing shows.
 */
export const decide = (
  spec: MessageLoopSpec,
  state: LoopState,
  move: Move,
): LoopState => {
  const response = responseAt(spec, state)
  if (!response || state.isDone || !listMoves(response).includes(move))
    return state
  if (move !== rightMove(response))
    return {
      ...state,
      tried: [...state.tried.filter((other) => other !== move), move],
    }
  return move === 'run'
    ? { step: state.step + 1, tried: [], isDone: false }
    : { ...state, tried: [], isDone: true }
}

/** The question, and then a response and its results for each round. */
export const countMessages = ({ step }: LoopState): number => 1 + 2 * step

/** The calls of one response with their numbers, which go on from the last. */
export const numberCalls = (
  { responses }: MessageLoopSpec,
  step: number,
): ListedCall[] => {
  const before = responses
    .slice(0, step)
    .reduce((sum, { calls }) => sum + calls.length, 0)
  return (responses[step]?.calls ?? []).map((call, index) => ({
    ...call,
    number: before + index + 1,
  }))
}

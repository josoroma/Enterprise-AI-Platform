import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import { PACES, SHEETS } from '@/lib/labs/message-loop/constants'
import { layScene } from '@/lib/labs/message-loop/scene'
import {
  describeDrawing,
  readLoop,
  viewCount,
  viewMoves,
  viewScreen,
  viewSlot,
} from '@/lib/labs/message-loop/texts'
import type {
  LoopPicture,
  LoopState,
  Move,
  Pace,
} from '@/lib/labs/message-loop/types'
import { decide, startLoop } from '@/lib/labs/message-loop/utils'
import type { LabProps } from '@/lib/labs/types'

/** The list of messages, the response that waits and what the reader does. */
export const useMessageLoopLab = ({
  spec,
  locale,
}: LabProps<'message-loop'>) => {
  const [state, setState] = useState<LoopState>(startLoop)
  const [hasMoved, setHasMoved] = useState(false)
  const still = useLessMotion()
  const handles = useRef<HTMLDivElement | null>(null)
  const isLeaving = useRef(false)

  // The buttons and "Start over" take each other's place. The next thing to
  // press takes the focus that would be left nowhere.
  useEffect(() => {
    if (!isLeaving.current) return
    isLeaving.current = false
    handles.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [state])

  const screen = viewScreen(spec, state, locale)
  const picture: LoopPicture = {
    scenes: {
      small: layScene(spec, state, screen.text, SHEETS.small, locale),
      narrow: layScene(spec, state, screen.text, SHEETS.narrow, locale),
      wide: layScene(spec, state, screen.text, SHEETS.wide, locale),
    },
    slot: viewSlot(spec, state, locale),
    screen,
    count: viewCount(state, locale),
    description: describeDrawing(spec, state, locale),
    turn: `${state.step} ${state.isDone ? 'done' : (state.tried.at(-1) ?? '')}`,
  }

  return {
    handles,
    picture,
    /** Nothing moves until the reader acts. */
    hasMoved,
    pace: (name: Pace) => (still ? STILL_TRANSITION : PACES[name]),
    moves: viewMoves(spec, state, locale),
    reading: readLoop(spec, state, locale),
    isDone: state.isDone,
    onMove: (move: Move) => {
      const next = decide(spec, state, move)
      isLeaving.current = next.isDone
      setHasMoved(true)
      setState(next)
    },
    onRestart: () => {
      isLeaving.current = true
      setHasMoved(false)
      setState(startLoop())
    },
  }
}

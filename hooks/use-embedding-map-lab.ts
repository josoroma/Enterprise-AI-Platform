import { bindDrag } from '@ui-sdk/core'
import { animate } from 'motion/react'
import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import type { Locale } from '@/lib/i18n/types'
import { REST_MS, SWING_SECONDS } from '@/lib/labs/embedding-map/constants'
import type {
  Arrow,
  MapState,
  SearchMode,
} from '@/lib/labs/embedding-map/types'
import {
  arrowAt,
  arrowBetween,
  chooseMode,
  chooseQuestion,
  isSameArrow,
  moveArrow,
  solveMap,
  startMap,
  turnByKey,
  viewMap,
} from '@/lib/labs/embedding-map/utils'

export const useEmbeddingMapLab = (neighbors: number, locale: Locale) => {
  const [state, setState] = useState<MapState>(startMap)
  // Where the arrow is drawn while it swings to its next question.
  const [swing, setSwing] = useState<Arrow | null>(null)
  const [plane, setPlane] = useState<HTMLElement | null>(null)
  const still = useLessMotion()
  const stopSwing = useRef<(() => void) | null>(null)
  const stopDrag = useRef<(() => void) | null>(null)
  const hintId = useId()

  useEffect(
    () => () => {
      stopSwing.current?.()
      stopDrag.current?.()
    },
    [],
  )

  // A drag that only passes between two topics does not meet the challenge.
  useEffect(() => {
    const rest = setTimeout(() => setState(solveMap), REST_MS)
    return () => clearTimeout(rest)
  }, [state.arrow])

  const swingTo = (next: MapState) => {
    const from = swing ?? state.arrow
    stopSwing.current?.()
    setState(next)
    if (still || isSameArrow(from, next.arrow)) {
      setSwing(null)
      return
    }
    setSwing(from)
    const run = animate(0, 1, {
      duration: SWING_SECONDS,
      ease: 'easeInOut',
      onUpdate: (share) => setSwing(arrowBetween(from, next.arrow, share)),
      onComplete: () => setSwing(null),
    })
    stopSwing.current = () => run.stop()
  }

  const move = (arrow: Arrow, from?: Arrow) => {
    stopSwing.current?.()
    setSwing(null)
    setState((current) => moveArrow(current, arrow, from))
  }

  return {
    view: viewMap(state, neighbors, locale),
    mode: state.mode,
    arrow: state.arrow,
    drawn: swing ?? state.arrow,
    questionId: state.moved ? null : state.question.id,
    isSolved: state.solved !== null,
    hintId,
    attachPlane: setPlane,
    onQuestionChange: (id: string) => swingTo(chooseQuestion(state, id)),
    onModeChange: (mode: SearchMode) => swingTo(chooseMode(state, mode)),
    onBearingChange: (bearing: number) => move({ ...state.arrow, bearing }),
    onLengthChange: (length: number) => move({ ...state.arrow, length }),
    onTipKeyDown: (event: KeyboardEvent) => {
      const arrow = turnByKey(state.arrow, event.key, event.shiftKey)
      if (!arrow) return
      event.preventDefault()
      move(arrow)
    },
    onPlaneClick: ({ clientX: x, clientY: y }: MouseEvent) => {
      if (plane && state.mode === 'meaning')
        move(arrowAt({ x, y }, plane.getBoundingClientRect(), state.arrow))
    },
    onTipPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (!plane || event.button !== 0) return
      const tip = event.currentTarget
      const box = tip.getBoundingClientRect()
      // Holding the tip off its center must not make it jump to the pointer.
      const grip = {
        x: event.clientX - box.left - box.width / 2,
        y: event.clientY - box.top - box.height / 2,
      }
      const began = swing ? moveArrow(state, swing) : state
      move(began.arrow)
      stopDrag.current?.()
      stopDrag.current = bindDrag(tip, event.nativeEvent, {
        cancelOnEscape: true,
        onMove: ({ x, y }) =>
          move(
            arrowAt(
              { x: x - grip.x, y: y - grip.y },
              plane.getBoundingClientRect(),
              began.arrow,
            ),
            began.arrow,
          ),
        onEnd: (end, canceled) => {
          // Only Escape puts the arrow back. A lost pointer leaves it there.
          if (canceled && end.type !== 'pointercancel')
            setState(({ solved }) => ({ ...began, solved }))
        },
      })
    },
  }
}

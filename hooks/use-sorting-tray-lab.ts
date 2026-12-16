import { bindDrag, dragThreshold } from '@ui-sdk/core'
import { type PointerEvent, useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText } from '@/lib/i18n/utils'
import {
  DRAG_GRIP,
  FRAMES,
  SORTING_TRAY_TEXT,
} from '@/lib/labs/sorting-tray/constants'
import { cornerIn, layTray } from '@/lib/labs/sorting-tray/geometry'
import type {
  Drag,
  Point,
  PressHandlers,
  TrayDrawingProps,
  TrayState,
} from '@/lib/labs/sorting-tray/types'
import {
  describeTray,
  isSorted,
  leaveCard,
  openCard,
  placeCard,
  readTray,
  startTray,
  viewCards,
  viewHand,
  viewZones,
} from '@/lib/labs/sorting-tray/utils'
import type { LabProps } from '@/lib/labs/types'

/** The place under a point of the window, and the drawing it is in. */
const findPlace = ({ x, y }: Point) => {
  const shape = document.elementFromPoint(x, y)?.closest('[data-place]')
  const place = shape?.getAttribute('data-place')
  const drawing = shape?.closest('svg')
  return place && drawing ? { place, drawing } : null
}

/** The line of cards, what was placed and how a card gets to its place. */
export const useSortingTrayLab = ({
  spec,
  locale,
}: LabProps<'sorting-tray'>) => {
  const [state, setState] = useState<TrayState>(() => startTray(spec))
  const [origin, setOrigin] = useState<Point | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [hand, setHand] = useState<HTMLElement | null>(null)
  const stopDrag = useRef<(() => void) | null>(null)
  const still = useLessMotion()

  useEffect(() => () => stopDrag.current?.(), [])

  const place = (id: string, drawing: Element | null, from?: Point) => {
    const box = drawing?.getBoundingClientRect()
    const held = hand?.getBoundingClientRect()
    const corner = from ?? (held && { x: held.left, y: held.top })
    setOrigin(box && corner ? cornerIn(box, corner) : null)
    setState((current) => placeCard(spec, current, id))
  }

  const press = (act: (shape: SVGElement) => void): PressHandlers => ({
    onClick: ({ currentTarget, detail }) => {
      // The second half of a double press would try a card nobody has read.
      if (detail < 2) act(currentTarget)
    },
    onKeyDown: (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      // A key held down would place the next card too.
      if (!event.repeat) act(event.currentTarget)
    },
  })

  const onHandPointerDown = (event: PointerEvent<HTMLElement>) => {
    const { target, currentTarget, nativeEvent, button, pointerType } = event
    // A finger drags by the number. On the text, it scrolls the page.
    const isGrip = target instanceof Element && target.closest('[data-grip]')
    if (button !== 0 || (pointerType === 'touch' && !isGrip)) return
    stopDrag.current?.()
    stopDrag.current = bindDrag(currentTarget, nativeEvent, {
      threshold: dragThreshold,
      cancelOnEscape: true,
      onMove: ({ x, y }) =>
        setDrag({ x, y, over: findPlace({ x, y })?.place ?? null }),
      onEnd: ({ clientX, clientY }, isCanceled) => {
        setDrag(null)
        const at = { x: clientX, y: clientY }
        const moved = Math.hypot(
          clientX - nativeEvent.clientX,
          clientY - nativeEvent.clientY,
        )
        const found = isCanceled || moved < dragThreshold ? null : findPlace(at)
        if (found)
          place(found.place, found.drawing, {
            x: at.x - DRAG_GRIP.x,
            y: at.y - DRAG_GRIP.y,
          })
      },
    })
  }

  const { last, moves } = state
  const done = isSorted(state)
  const zones = viewZones(spec, state, locale)
  const over = drag?.over ? zones[drag.over] : undefined
  const drawing: TrayDrawingProps = {
    description: describeTray(spec, state, locale),
    zones:
      drag?.over && over
        ? { ...zones, [drag.over]: { ...over, tone: 'over' } }
        : zones,
    cards: viewCards(spec, state, locale),
    origin: still ? null : origin,
    miss:
      last.kind === 'move' && last.verdict !== 'right'
        ? { move: moves, place: last.place }
        : null,
    still,
    isSorted: done,
    pressZone: (id) => press((shape) => place(id, shape.closest('svg'))),
    pressCard: (id) =>
      press(() => setState((current) => openCard(current, id))),
  }

  return {
    narrow: layTray(spec, state, locale, FRAMES.narrow),
    wide: layTray(spec, state, locale, FRAMES.wide),
    drawing,
    drag,
    hand: viewHand(spec, state, locale),
    reading: readTray(spec, state, locale),
    goal: {
      reached: done,
      text: done
        ? spec.finding[locale]
        : fillText(SORTING_TRAY_TEXT.goal[locale], { n: spec.cards.length }),
    },
    isFresh: moves === 0 && last.kind === 'start',
    attachHand: setHand,
    onHandPointerDown,
    onLater: () => setState(leaveCard),
    onRestart: () => setState(startTray(spec)),
  }
}

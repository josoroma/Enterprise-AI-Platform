import { motion } from 'motion/react'

import { SortingTrayCard } from '@/components/labs/sorting-tray-card'
import { SortingTrayMark } from '@/components/labs/sorting-tray-mark'
import { SortingTrayMiss } from '@/components/labs/sorting-tray-miss'
import { SortingTrayZone } from '@/components/labs/sorting-tray-zone'
import { cn } from '@/lib/design/cn'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import { MOVE_TRANSITION } from '@/lib/labs/sorting-tray/constants'
import type { Tray, TrayDrawingProps } from '@/lib/labs/sorting-tray/types'

export const SortingTrayDrawing = ({
  tray,
  className,
  description,
  zones,
  cards,
  origin,
  miss,
  still,
  isSorted,
  pressZone,
  pressCard,
}: TrayDrawingProps & { tray: Tray; className: string }) => {
  const { frame, height, layout } = tray
  const transition = still ? STILL_TRANSITION : MOVE_TRANSITION
  const start = origin && {
    x: origin.x * frame.width,
    y: origin.y * frame.width,
  }
  const missed = tray.zones.find(({ id }) => id === miss?.place)
  return (
    // A card flies in from the hand, above the edge of the drawing.
    <svg
      role='group'
      aria-label={description}
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('relative h-auto w-full overflow-visible', className)}
    >
      {layout === 'columns' ? (
        <motion.rect
          x={1}
          y={1}
          width={frame.width - 2}
          rx={frame.rim + 12}
          initial={false}
          animate={{ height: height - 2 }}
          transition={transition}
          className='fill-card stroke-foreground/30'
        />
      ) : null}
      {tray.zones.map((zone) => {
        const view = zones[zone.id]
        return view ? (
          <SortingTrayZone
            key={zone.id}
            zone={zone}
            view={view}
            layout={layout}
            frame={frame}
            isOff={isSorted}
            transition={transition}
            press={pressZone(zone.id)}
          />
        ) : null
      })}
      {tray.cards.map((card) => {
        const view = cards[card.id]
        return view ? (
          <SortingTrayCard
            key={card.id}
            card={card}
            view={view}
            frame={frame}
            width={tray.cardWidth}
            start={start}
            transition={transition}
            press={pressCard(card.id)}
          />
        ) : null
      })}
      {miss && missed ? (
        <SortingTrayMark
          tone={zones[missed.id]?.tone === 'deeper' ? 'deeper' : 'wrong'}
          x={missed.x + missed.mark.x}
          y={missed.y + missed.mark.y}
        />
      ) : null}
      {miss && missed && start && tray.inHand ? (
        <SortingTrayMiss
          key={miss.move}
          face={tray.inHand}
          frame={frame}
          width={tray.cardWidth}
          start={start}
          middle={{
            x: missed.x + missed.middle.x,
            y: missed.y + missed.middle.y,
          }}
        />
      ) : null}
    </svg>
  )
}

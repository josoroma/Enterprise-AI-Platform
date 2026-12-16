import type { Transition } from 'motion/react'

import { RequestPathGlyph } from '@/components/labs/request-path-glyph'
import { RequestPathHalf } from '@/components/labs/request-path-half'
import { cn } from '@/lib/design/cn'
import { ROAD, STATION } from '@/lib/labs/request-path/constants'
import type { PathDrawing } from '@/lib/labs/request-path/types'
import { laneOnPhone, measureRoad } from '@/lib/labs/request-path/utils'

type RequestPathRowProps = {
  drawing: PathDrawing
  index: number
  transition: Transition
}

/**
 * The stretch of road beside one station, on a phone. The controls of the
 * station set the height of the row, so the road above its line has a fixed
 * height and the road below it takes what is left.
 */
export const RequestPathRow = ({
  drawing: { stations, tokens },
  index,
  transition,
}: RequestPathRowProps) => {
  const station = stations[index]
  if (!station) return null
  const lane = laneOnPhone(tokens.length)
  const road = measureRoad(tokens.length, lane)
  const above = station.control ? 'h-12.5' : 'h-6'
  const half = { station, index, tokens, lane }
  return (
    <div
      aria-hidden
      style={{ left: ROAD.before, width: road }}
      className='absolute inset-y-0 flex flex-col'
    >
      <div className={cn('relative shrink-0', above)}>
        <RequestPathHalf {...half} part='above' layer='road' />
      </div>
      <div className='relative grow'>
        <RequestPathHalf {...half} part='below' layer='road' />
      </div>
      <div className={cn('absolute inset-x-0 top-0', above)}>
        <svg
          viewBox={`0 ${-STATION.reach} ${road} ${2 * STATION.reach}`}
          width={road}
          height={2 * STATION.reach}
          className='absolute bottom-0 left-0 translate-y-1/2 overflow-visible'
        >
          <RequestPathGlyph
            station={station}
            index={index}
            tokens={tokens}
            lane={lane}
            isDown
            transition={transition}
          />
        </svg>
      </div>
      {/* Over the next row too: a request reaches into it. */}
      <div className='absolute inset-0 z-10 flex flex-col'>
        <div className={cn('relative shrink-0', above)}>
          <RequestPathHalf {...half} part='above' layer='tokens' />
        </div>
        <div className='relative grow'>
          <RequestPathHalf {...half} part='below' layer='tokens' />
        </div>
      </div>
    </div>
  )
}

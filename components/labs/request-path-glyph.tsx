import type { Transition } from 'motion/react'

import { RequestPathGate } from '@/components/labs/request-path-gate'
import { RequestPathModel } from '@/components/labs/request-path-model'
import { RequestPathPages } from '@/components/labs/request-path-pages'
import { STATION, TOKEN } from '@/lib/labs/request-path/constants'
import type { StationView, Token } from '@/lib/labs/request-path/types'
import { laneCenter, measureRoad, turnBox } from '@/lib/labs/request-path/utils'

type RequestPathGlyphProps = {
  station: StationView
  index: number
  tokens: readonly Token[]
  lane: number
  isDown: boolean
  transition: Transition
}

/** A station, drawn around the point where its line meets the road's edge. */
export const RequestPathGlyph = ({
  station,
  index,
  tokens,
  lane,
  isDown,
  transition,
}: RequestPathGlyphProps) => {
  const road = measureRoad(tokens.length, lane)
  if (station.kind === 'check')
    return (
      <RequestPathGate
        station={station}
        index={index}
        tokens={tokens}
        lane={lane}
        isDown={isDown}
      />
    )
  if (station.kind === 'model')
    return (
      <RequestPathModel
        badge={station.badge}
        lanes={tokens.map(({ lane: at }) => laneCenter(at, lane))}
        road={road}
        isDown={isDown}
        transition={transition}
      />
    )
  const centers = tokens.map(({ id, lane: at }) => {
    const across = laneCenter(at, lane)
    return { id, x: isDown ? across : 0, y: isDown ? 0 : across }
  })
  if (station.kind === 'source')
    return (
      <g>
        <rect
          {...turnBox(
            isDown,
            [-STATION.source / 2, STATION.source],
            [-4, road + 8],
          )}
          rx={6}
          strokeWidth={1.5}
          className='fill-card stroke-foreground/60'
        />
        {centers.map(({ id, x, y }) => (
          <g key={id} transform={`translate(${x} ${y})`}>
            <RequestPathPages count={station.pages} />
          </g>
        ))}
      </g>
    )
  return station.kind === 'road' ? null : (
    <g>
      {centers.map(({ id, x, y }) => (
        <circle
          key={id}
          cx={x}
          cy={y}
          r={TOKEN.radius - 3}
          strokeWidth={1.5}
          className='fill-card stroke-foreground/30'
        />
      ))}
    </g>
  )
}

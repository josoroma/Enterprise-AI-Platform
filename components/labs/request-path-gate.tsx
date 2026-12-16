import { cn } from '@/lib/design/cn'
import { RESULT_STYLES, STATION } from '@/lib/labs/request-path/constants'
import type { StationView, Token } from '@/lib/labs/request-path/types'
import {
  gateOf,
  measureRoad,
  splitDoor,
  turnBox,
} from '@/lib/labs/request-path/utils'

type RequestPathGateProps = {
  station: StationView
  index: number
  tokens: readonly Token[]
  lane: number
  isDown: boolean
}

/**
 * A check: two posts and, when it is in force, a door for each lane. The door
 * opens for a request it lets through, opens halfway where it changes the
 * answer, and stays shut for one it stops. The posts of a check that stops
 * nobody are hollow, because an open door leaves nothing else to tell them by.
 */
export const RequestPathGate = ({
  station,
  index,
  tokens,
  lane,
  isDown,
}: RequestPathGateProps) => {
  const road = measureRoad(tokens.length, lane)
  const { bar, post } = STATION
  const line = turnBox(isDown, [0, 0], [0, road])
  return (
    <g>
      <line
        x1={line.x}
        y1={line.y}
        x2={line.x + line.width}
        y2={line.y + line.height}
        className='stroke-foreground/40 stroke-[1.5] [stroke-dasharray:2_4]'
      />
      {tokens.map((token) => {
        const gate = gateOf(station, index, token)
        return splitDoor(token.lane, tokens.length, lane).map(
          (across, half) => (
            <rect
              key={`${token.id}-${half === 0 ? 'near' : 'far'}`}
              {...turnBox(isDown, [-bar / 2, bar], across)}
              className={cn(
                'transition-[scale,opacity] duration-200 [transform-box:fill-box]',
                isDown
                  ? half === 0
                    ? 'origin-left'
                    : 'origin-right'
                  : half === 0
                    ? 'origin-top'
                    : 'origin-bottom',
                !gate && 'opacity-0',
                gate === 'lifted' && (isDown ? 'scale-x-0' : 'scale-y-0'),
                gate === 'narrowed' && (isDown ? 'scale-x-70' : 'scale-y-70'),
                gate === 'stopped' && token.result && token.result !== 'limited'
                  ? RESULT_STYLES[token.result].token
                  : 'fill-foreground',
              )}
            />
          ),
        )
      })}
      {[-post, road].map((across) => (
        <rect
          key={across}
          {...turnBox(isDown, [-bar, 2 * bar], [across, post])}
          rx={1.5}
          strokeWidth={1.25}
          className={
            station.isShut
              ? 'fill-foreground stroke-foreground'
              : 'fill-card stroke-foreground/60'
          }
        />
      ))}
    </g>
  )
}

import { RequestPathStretch } from '@/components/labs/request-path-stretch'
import { RequestPathToken } from '@/components/labs/request-path-token'
import { cn } from '@/lib/design/cn'
import { RESULT_STYLES } from '@/lib/labs/request-path/constants'
import type { StationView, Token } from '@/lib/labs/request-path/types'
import {
  laneCenter,
  measureRoad,
  placeInRow,
} from '@/lib/labs/request-path/utils'

type RequestPathHalfProps = {
  station: StationView
  index: number
  tokens: readonly Token[]
  lane: number
  part: 'above' | 'below'
  /** The requests are drawn over the stations, and the road under them. */
  layer: 'road' | 'tokens'
}

/** The road above or below the line of a station, as tall as its box. */
export const RequestPathHalf = ({
  station,
  index,
  tokens,
  lane,
  part,
  layer,
}: RequestPathHalfProps) => (
  <svg className='absolute inset-0 size-full overflow-visible'>
    {layer === 'road' ? (
      <RequestPathStretch
        surface={station.surface}
        road={measureRoad(tokens.length, lane)}
        length='100%'
        isDown
      />
    ) : null}
    {/* The picked one goes last, so its ring is whole next to its neighbors. */}
    {[
      ...tokens.filter(({ isPicked }) => !isPicked),
      ...tokens.filter(({ isPicked }) => isPicked),
    ].map((token) => {
      const place = placeInRow(token, index)
      const x = laneCenter(token.lane, lane)
      const covered = `${place[part] * 100}%`
      if (layer === 'road')
        return (
          <g key={token.id}>
            {(part === 'above' && index === 0) ||
            (part === 'below' && station.kind === 'end') ? null : (
              <line x1={x} x2={x} y2='100%' className='stroke-foreground/15' />
            )}
            {place[part] > 0 &&
            token.at > 0 &&
            (index > 0 || part === 'below') ? (
              // Shut at its edges where it stops short, or it would go up into
              // the station before.
              <svg overflow={place.back > 0 ? 'hidden' : 'visible'}>
                <line
                  x1={x}
                  x2={x}
                  y2={covered}
                  transform={`translate(0 ${-place.back})`}
                  strokeLinecap='square'
                  className={cn(
                    token.isPicked ? 'stroke-5' : 'stroke-3',
                    token.result
                      ? RESULT_STYLES[token.result].line
                      : 'stroke-signal',
                  )}
                />
              </svg>
            ) : null}
          </g>
        )
      return place.isIn === part ? (
        <svg key={token.id} x={x} y={covered} overflow='visible'>
          <g transform={`translate(0 ${-place.back})`}>
            <RequestPathToken token={token} isDown />
          </g>
        </svg>
      ) : null
    })}
  </svg>
)

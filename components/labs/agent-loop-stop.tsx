import { cn } from '@/lib/design/cn'
import { MODEL_LANES, SMALL_TEXT } from '@/lib/labs/agent-loop/constants'
import type { Track } from '@/lib/labs/agent-loop/types'

type AgentLoopStopProps = {
  track: Track
  kind: 'model' | 'app'
  name: string
  action: string
}

/** The model, drawn as a net, or the application, drawn as a window. */
export const AgentLoopStop = ({
  track,
  kind,
  name,
  action,
}: AgentLoopStopProps) => {
  const { width, height } = track.stop
  const reach = width / 2 - 11
  return (
    <g transform={`translate(${track[kind]} 0)`}>
      <text
        y={track.stopLabel.y}
        textAnchor='middle'
        fontSize={track.stopLabel.fontSize}
        className={cn('fill-muted-foreground', SMALL_TEXT)}
      >
        <tspan className='fill-foreground font-semibold'>{name}</tspan> {action}
      </text>
      <g transform={`translate(0 ${track.top})`}>
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          rx={10}
          strokeWidth={2}
          className={
            kind === 'model'
              ? 'fill-card stroke-signal'
              : 'fill-card stroke-foreground'
          }
        />
        {kind === 'model' ? (
          <>
            {MODEL_LANES.flatMap((from) =>
              MODEL_LANES.map((to) => (
                <line
                  key={`${from} ${to}`}
                  x1={-reach}
                  y1={from}
                  x2={reach}
                  y2={to}
                  className='stroke-signal/50'
                />
              )),
            )}
            {MODEL_LANES.flatMap((lane) =>
              [-reach, reach].map((side) => (
                <circle
                  key={`${lane} ${side}`}
                  cx={side}
                  cy={lane}
                  r={2.75}
                  className='fill-signal'
                />
              )),
            )}
          </>
        ) : (
          <path
            d={`M${-width / 2} ${-height / 2 + 11}h${width}M-7 1l5 4.5-5 4.5M2 10h7`}
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
            className='fill-none stroke-foreground'
          />
        )}
      </g>
    </g>
  )
}

import { cn } from '@/lib/design/cn'
import { LANES, SMALL_TEXT } from '@/lib/labs/error-report/constants'
import type { Frame } from '@/lib/labs/error-report/types'

type ErrorReportAgentProps = { frame: Frame; y: number; name: string }

/** Who gets the result and chooses a road. */
export const ErrorReportAgent = ({
  frame: { agent, fontSize },
  y,
  name,
}: ErrorReportAgentProps) => {
  const { x, size, nameY } = agent
  const reach = size * 0.24
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-size / 2}
        y={-size / 2}
        width={size}
        height={size}
        rx={size * 0.26}
        strokeWidth={2}
        className='fill-card stroke-signal'
      />
      {LANES.flatMap((from) =>
        LANES.map((to) => (
          <line
            key={`${from} ${to}`}
            x1={-reach}
            y1={from * size}
            x2={reach}
            y2={to * size}
            className='stroke-signal/50'
          />
        )),
      )}
      {LANES.flatMap((lane) =>
        [-reach, reach].map((side) => (
          <circle
            key={`${lane} ${side}`}
            cx={side}
            cy={lane * size}
            r={size * 0.065}
            className='fill-signal'
          />
        )),
      )}
      <text
        y={nameY}
        textAnchor='middle'
        fontSize={fontSize - 1}
        className={cn('fill-foreground font-semibold', SMALL_TEXT)}
      >
        {name}
      </text>
    </g>
  )
}

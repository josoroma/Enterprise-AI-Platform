import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/agent-loop/constants'
import type { Point } from '@/lib/labs/agent-loop/types'

type AgentLoopCallProps = {
  lap: number
  /** The way it has come since it left the model. */
  way: readonly Point[]
  place: Point
}

/** The call, with the number of its lap and the way it has come. */
export const AgentLoopCall = ({ lap, way, place }: AgentLoopCallProps) => (
  <>
    <polyline
      points={way.map((point) => point.join(' ')).join(',')}
      strokeWidth={4}
      strokeLinecap='round'
      strokeLinejoin='round'
      className='fill-none stroke-signal'
    />
    <g transform={`translate(${place.join(' ')})`}>
      <circle
        r={10}
        strokeWidth={2}
        className='fill-signal stroke-card @max-[19rem]:[r:12px]'
      />
      <text
        y={4.25}
        textAnchor='middle'
        fontSize={12}
        className={cn('fill-background font-mono font-medium', SMALL_TEXT)}
      >
        {lap}
      </text>
    </g>
  </>
)

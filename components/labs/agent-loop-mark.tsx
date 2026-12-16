import { cn } from '@/lib/design/cn'
import { MARKS } from '@/lib/labs/agent-loop/constants'

type AgentLoopMarkProps = {
  x: number
  y: number
  mark: keyof typeof MARKS
  /** The class of its fill. */
  fill: string
}

/** How something went: a check, a cross or a dash on a disk. */
export const AgentLoopMark = ({ x, y, mark, fill }: AgentLoopMarkProps) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={8.5} strokeWidth={2} className={cn('stroke-card', fill)} />
    <path
      d={MARKS[mark]}
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
      className='fill-none stroke-background'
    />
  </g>
)

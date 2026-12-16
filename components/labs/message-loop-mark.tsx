import { cn } from '@/lib/design/cn'
import { MARKS, TONE_STYLES } from '@/lib/labs/message-loop/constants'

type MessageLoopMarkProps = { x: number; y: number; mark: keyof typeof MARKS }

/** A check or a cross on a disk. */
export const MessageLoopMark = ({ x, y, mark }: MessageLoopMarkProps) => (
  <g transform={`translate(${x} ${y})`}>
    <circle
      r={8.5}
      strokeWidth={2}
      className={cn('stroke-card', TONE_STYLES[mark].fill)}
    />
    <path
      d={MARKS[mark]}
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
      className='fill-none stroke-background'
    />
  </g>
)

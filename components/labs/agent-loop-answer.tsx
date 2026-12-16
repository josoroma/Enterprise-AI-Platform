import { AgentLoopMark } from '@/components/labs/agent-loop-mark'
import { cn } from '@/lib/design/cn'
import { TONE_STYLES } from '@/lib/labs/agent-loop/constants'
import type { Tone, Track } from '@/lib/labs/agent-loop/types'

type AgentLoopAnswerProps = { track: Track; tone: Tone | null }

/** What the model says once it stops going round, in a bubble. */
export const AgentLoopAnswer = ({
  track: { answer },
  tone,
}: AgentLoopAnswerProps) => (
  <g
    transform={`translate(${answer.x} ${answer.y})`}
    className={cn('transition-opacity duration-300', !tone && 'opacity-0')}
  >
    <path
      d='M-18-5a9 9 0 0 1 9-9H9a9 9 0 0 1 9 9V1a9 9 0 0 1-2 5.7L26 17 8 10H-9a9 9 0 0 1-9-9Z'
      strokeWidth={1.75}
      strokeLinejoin='round'
      className='fill-card stroke-foreground'
    />
    {tone ? <AgentLoopMark x={0} y={-2} {...TONE_STYLES[tone]} /> : null}
  </g>
)

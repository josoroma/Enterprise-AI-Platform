import { AgentLoopMark } from '@/components/labs/agent-loop-mark'
import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/agent-loop/constants'
import type { GateView, Track } from '@/lib/labs/agent-loop/types'

type AgentLoopGateProps = {
  track: Track
  gate: GateView
  /** The word under the person: "You". */
  you: string
}

/**
 * The bar across the road and the person who lifts it. When the limit covers
 * the expense the bar stays up and the person is only an outline, because
 * nobody asks.
 */
export const AgentLoopGate = ({
  track,
  gate: { isOpen, isRefusing, person, lines },
  you,
}: AgentLoopGateProps) => {
  const isUnasked = person === 'unasked'
  const isAway = person === 'away' || isUnasked
  const isAsked = person === 'asked'
  const reach = track.road / 2
  return (
    <g>
      <g transform={`translate(${track.right - reach - 5} ${track.gate.y})`}>
        <rect
          x={-1}
          y={-2.5}
          width={track.road + 13}
          height={5}
          rx={2.5}
          className={cn(
            'origin-[0_0] transition-[rotate] duration-300',
            isOpen && '-rotate-80',
            isRefusing ? 'fill-destructive' : 'fill-foreground',
          )}
        />
        <rect
          x={-4}
          y={-7}
          width={7}
          height={14}
          rx={2}
          className='fill-foreground'
        />
      </g>
      <g transform={`translate(${track.person.x} ${track.person.y})`}>
        <path
          d='M-10.5 21v-2.5a10.5 10.5 0 0 1 21 0V21ZM5.8-1.5a5.8 5.8 0 1 1-11.6 0a5.8 5.8 0 0 1 11.6 0Z'
          strokeWidth={1.5}
          strokeLinejoin='round'
          className={cn(
            'transition-colors',
            isAway
              ? cn(
                  'fill-none [stroke-dasharray:3_2.5]',
                  isUnasked ? 'stroke-destructive' : 'stroke-muted-foreground',
                )
              : isAsked
                ? 'fill-signal stroke-signal'
                : 'fill-foreground stroke-foreground',
          )}
        />
        {person === 'approved' ? (
          <AgentLoopMark x={-10} y={4} mark='check' fill='fill-success' />
        ) : null}
        {person === 'rejected' ? (
          <AgentLoopMark x={-10} y={4} mark='cross' fill='fill-destructive' />
        ) : null}
      </g>
      <text
        x={track.person.x}
        y={track.person.nameY}
        textAnchor='middle'
        fontSize={track.fontSize}
        className={cn(
          isAway ? 'fill-muted-foreground' : 'fill-foreground',
          SMALL_TEXT,
        )}
      >
        {you}
      </text>
      {lines.map((line, index) => (
        <text
          key={index === 0 ? 'first' : 'second'}
          x={track.limit.x}
          y={track.limit.y + index * track.limit.line}
          textAnchor='end'
          fontSize={track.fontSize}
          className={cn(
            SMALL_TEXT,
            isAsked
              ? 'fill-signal font-semibold'
              : index === 1
                ? 'fill-muted-foreground'
                : isUnasked
                  ? 'fill-destructive font-semibold'
                  : 'fill-foreground font-medium',
          )}
        >
          {line}
        </text>
      ))}
    </g>
  )
}

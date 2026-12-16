import { BUBBLE } from '@/lib/labs/command-run/constants'
import type { BubbleKind } from '@/lib/labs/command-run/types'

type CommandRunBubbleProps = { kind: BubbleKind; y: number }

/**
 * A comment on its line: filled when it is new, an outline when it was there
 * already, and a second one on top when the same thing is posted again.
 */
export const CommandRunBubble = ({ kind, y }: CommandRunBubbleProps) => (
  <g transform={`translate(0 ${y})`} strokeLinejoin='round'>
    <path
      d={BUBBLE}
      strokeWidth={1.5}
      className={
        kind === 'fresh'
          ? 'fill-signal stroke-signal'
          : 'fill-card stroke-foreground/70'
      }
    />
    {kind === 'repeated' ? (
      <path
        d={BUBBLE}
        transform='translate(5 -3)'
        strokeWidth={1.5}
        className='fill-destructive stroke-card'
      />
    ) : null}
  </g>
)

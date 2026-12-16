import { ToolCheckpointText } from '@/components/labs/tool-checkpoint-text'
import { cn } from '@/lib/design/cn'
import type { Frame } from '@/lib/labs/tool-checkpoint/types'

type ToolCheckpointPromptProps = {
  frame: Frame
  isOn: boolean
  name: string
  onPlace: () => void
}

/** The sheet pinned over Claude, where the rule is one more sentence. */
export const ToolCheckpointPrompt = ({
  frame: {
    prompt: { badge, text, target, ...sheet },
  },
  isOn,
  name,
  onPlace,
}: ToolCheckpointPromptProps) => {
  const [badgeX, badgeY] = badge
  return (
    <g onClick={onPlace} className='group cursor-pointer touch-manipulation'>
      <rect
        {...target}
        rx={10}
        className='fill-transparent transition-colors group-hover:fill-foreground/5'
      />
      <rect
        {...sheet}
        rx={6}
        strokeWidth={1.5}
        strokeDasharray={isOn ? undefined : '4 4'}
        className={cn(
          'transition-colors',
          isOn
            ? 'fill-signal/15 stroke-signal'
            : 'fill-card stroke-foreground/60',
        )}
      />
      <circle
        cx={badgeX}
        cy={badgeY}
        r={9}
        strokeWidth={1.5}
        className='fill-card stroke-foreground/60 transition-colors group-hover:stroke-signal'
      />
      <path
        d={`M${badgeX - 4} ${badgeY}h8m-4-4v8`}
        strokeWidth={1.75}
        strokeLinecap='round'
        className='stroke-foreground/70'
      />
      <ToolCheckpointText at={text} look='title'>
        {name}
      </ToolCheckpointText>
    </g>
  )
}

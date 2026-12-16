import { cn } from '@/lib/design/cn'
import { MARKS } from '@/lib/labs/research-team/constants'
import type { Dot } from '@/lib/labs/research-team/types'

type ResearchTeamDotProps = { x: number; y: number; radius: number; dot: Dot }

/** One source: here, on its way, missing, or one that somebody already had. */
export const ResearchTeamDot = ({ x, y, radius, dot }: ResearchTeamDotProps) =>
  dot === 'repeated' ? (
    <path
      transform={`translate(${x} ${y}) scale(${radius / 2.5})`}
      d={MARKS.repeated}
      strokeWidth={1.75}
      strokeLinecap='round'
      className='fill-none stroke-destructive'
    />
  ) : (
    <circle
      cx={x}
      cy={y}
      r={radius}
      strokeWidth={1.25}
      className={cn(
        'transition-colors duration-300',
        dot === 'found' && 'fill-signal stroke-signal',
        dot === 'planned' && 'fill-card stroke-signal',
        dot === 'missing' && 'fill-none stroke-foreground/50',
      )}
    />
  )

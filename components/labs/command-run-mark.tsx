import { cn } from '@/lib/design/cn'

type CommandRunMarkProps = { isGood: boolean; x: number; y: number }

/** How the run ended, on the corner of its last station. */
export const CommandRunMark = ({ isGood, x, y }: CommandRunMarkProps) => (
  <g transform={`translate(${x} ${y})`}>
    <g className='origin-center animate-pop [animation-delay:var(--delay)] transform-fill motion-reduce:[animation-delay:0s]'>
      <circle
        r={7.5}
        strokeWidth={2}
        className={cn(
          'stroke-card',
          isGood ? 'fill-success' : 'fill-destructive',
        )}
      />
      <path
        d={
          isGood ? 'm-3.4 .3 2.4 2.4 4.4-5' : 'm-2.7-2.7 5.4 5.4m0-5.4-5.4 5.4'
        }
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='fill-none stroke-background'
      />
    </g>
  </g>
)

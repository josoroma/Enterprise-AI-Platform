import { CheckIcon } from '@/components/ui/check-icon'
import { FlagIcon } from '@/components/ui/flag-icon'
import { cn } from '@/lib/design/cn'
import type { Timing } from '@/lib/labs/trace-inspector/types'

type TraceInspectorEndProps = {
  isWide: boolean
  isReached: boolean
  timing: Timing
}

/** The end of the track, where a conversation finishes on its own. */
export const TraceInspectorEnd = ({
  isWide,
  isReached,
  timing,
}: TraceInspectorEndProps) => (
  <span
    style={{ transitionDelay: `${timing.fill.delay}s` }}
    className={cn(
      'absolute grid size-[calc(var(--u)*1.75)] place-items-center rounded-full border-2 transition-colors duration-200 [&_svg]:col-start-1 [&_svg]:row-start-1 [&_svg]:size-[calc(var(--u)*1.125)] [&_svg]:transition-opacity [&_svg]:[transition-delay:inherit] [&_svg]:duration-200',
      isWide
        ? 'top-1/2 right-0 -translate-y-1/2'
        : 'bottom-0 left-1/2 -translate-x-1/2',
      isReached
        ? 'border-success bg-success text-background'
        : 'border-foreground/60 bg-card text-foreground',
    )}
  >
    {/* Both stay, so the mark changes when the train arrives and not before. */}
    <FlagIcon className={cn(isReached && 'opacity-0')} />
    <CheckIcon className={cn(!isReached && 'opacity-0')} />
  </span>
)

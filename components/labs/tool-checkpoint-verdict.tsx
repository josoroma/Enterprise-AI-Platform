import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'
import type { Verdict } from '@/lib/labs/tool-checkpoint/types'

/** What the choice gave and why, right under the drawing. */
export const ToolCheckpointVerdict = ({ tone, result, why }: Verdict) => (
  <div className='flex min-w-0 flex-1 items-start gap-3'>
    <span
      key={tone}
      aria-hidden
      className={cn(
        'flex size-7 shrink-0 animate-pop items-center justify-center rounded-full border-2 border-current *:size-5',
        tone === 'good' && 'text-success',
        tone === 'bad' && 'text-destructive',
      )}
    >
      {tone === 'good' ? (
        <CheckIcon />
      ) : tone === 'bad' ? (
        <CrossIcon />
      ) : (
        <DashIcon />
      )}
    </span>
    <p className='min-w-0 flex-1 leading-relaxed text-pretty'>
      <strong className='font-semibold'>{result}</strong> {why}
    </p>
  </div>
)

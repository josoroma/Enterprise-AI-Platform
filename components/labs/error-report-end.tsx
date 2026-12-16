import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'
import type { EndView } from '@/lib/labs/error-report/types'

type ErrorReportEndProps = EndView & {
  another: string
  onAnother: (() => void) | null
}

/**
 * Where the road ended: what somebody reads because of it, and why. It keeps
 * its room while the result is on its way.
 */
export const ErrorReportEnd = ({
  tone,
  verdict,
  why,
  reader,
  says,
  isArrived,
  another,
  onAnother,
}: ErrorReportEndProps) => {
  const { Icon, color } = {
    good: { Icon: CheckIcon, color: 'text-success' },
    half: { Icon: DashIcon, color: 'text-muted-foreground' },
    bad: { Icon: CrossIcon, color: 'text-destructive' },
  }[tone]
  return (
    <div
      className={cn(
        'grid grid-cols-[minmax(0,1fr)] gap-2.5 px-1 sm:px-0',
        isArrived ? 'animate-reveal' : 'invisible',
      )}
    >
      <p className='text-sm leading-relaxed text-pretty'>
        <span className='block text-muted-foreground'>{reader}</span>
        <span className='mt-1 block w-fit rounded-2xl rounded-tl-sm border border-transparent bg-secondary px-3.5 py-2 text-base leading-snug text-secondary-foreground'>
          {says}
        </span>
      </p>
      <p className='text-sm leading-relaxed text-pretty'>
        <Icon
          className={cn(
            'mr-1 -ml-0.5 inline-block size-5 align-[-0.3em]',
            color,
          )}
        />
        <strong className='font-semibold'>{verdict}</strong> {why}
      </p>
      {onAnother ? (
        <Button className='justify-self-start' onClick={onAnother}>
          {another}
        </Button>
      ) : null}
    </div>
  )
}

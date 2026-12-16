import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'
import type { VerdictView } from '@/lib/labs/batch-planner/types'

type BatchPlannerVerdictProps = VerdictView & {
  another: string
  onAnother: (() => void) | null
}

/** Whether this way to send the job works, and why. */
export const BatchPlannerVerdict = ({
  tone,
  headline,
  text,
  another,
  onAnother,
}: BatchPlannerVerdictProps) => {
  const { Icon, color } = {
    good: { Icon: CheckIcon, color: 'text-success' },
    half: { Icon: DashIcon, color: 'text-muted-foreground' },
    bad: { Icon: CrossIcon, color: 'text-destructive' },
  }[tone]
  return (
    <div className='grid content-start gap-3'>
      <p className='leading-relaxed text-pretty'>
        <Icon
          className={cn(
            'mr-1 -ml-0.5 inline-block size-5 align-[-0.25em]',
            color,
          )}
        />
        <strong className='font-semibold'>{headline}</strong> {text}
      </p>
      {onAnother ? (
        <Button className='justify-self-start' onClick={onAnother}>
          {another}
        </Button>
      ) : null}
    </div>
  )
}

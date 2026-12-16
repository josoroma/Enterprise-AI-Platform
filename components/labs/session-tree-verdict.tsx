import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { VerdictView } from '@/lib/labs/session-tree/types'

type SessionTreeVerdictProps = VerdictView & {
  another: string
  onAnother: (() => void) | null
}

/** Whether it was a good way to go on, why, and what the person gets. */
export const SessionTreeVerdict = ({
  isRight,
  verdict,
  why,
  receives,
  gets,
  another,
  onAnother,
}: SessionTreeVerdictProps) => {
  const Icon = isRight ? CheckIcon : CrossIcon
  return (
    <div
      // A new one comes in again, so a change of words is seen.
      key={gets}
      className='mx-auto grid max-w-md animate-reveal grid-cols-[minmax(0,1fr)] gap-3 px-2 pt-4 @xl:max-w-3xl @xl:px-0'
    >
      <p className='leading-relaxed text-pretty'>
        <Icon
          className={cn(
            'mr-1 -ml-0.5 inline-block size-5 align-[-0.25em]',
            isRight ? 'text-success' : 'text-destructive',
          )}
        />
        <strong className='font-semibold'>{verdict}</strong> {why}
      </p>
      <p className='text-sm leading-relaxed text-pretty'>
        <span className='block text-muted-foreground'>{receives}</span>
        <span className='mt-1 block w-fit rounded-2xl rounded-tl-sm border border-transparent bg-secondary px-3.5 py-2 text-base leading-snug text-secondary-foreground'>
          {gets}
        </span>
      </p>
      {onAnother ? (
        <Button className='justify-self-start' onClick={onAnother}>
          {another}
        </Button>
      ) : null}
    </div>
  )
}

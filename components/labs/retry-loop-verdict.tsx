import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { VerdictView } from '@/lib/labs/retry-loop/types'

type RetryLoopVerdictProps = VerdictView & {
  another: string
  onAnother: (() => void) | null
}

/** How the last choice went, and why. */
export const RetryLoopVerdict = ({
  tone,
  verdict,
  why,
  another,
  onAnother,
}: RetryLoopVerdictProps) => {
  const isGood = tone === 'good'
  const Icon = isGood ? CheckIcon : CrossIcon
  return (
    <div className='grid grid-cols-[minmax(0,1fr)] gap-3 px-1 sm:px-0'>
      <p
        key={`${tone} ${why}`}
        className='max-w-[68ch] animate-reveal leading-relaxed text-pretty'
      >
        <Icon
          className={
            isGood
              ? 'mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-success'
              : 'mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-destructive'
          }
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

import { useId } from 'react'

import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { Kind, Mark } from '@/lib/labs/overlap-score/types'

type OverlapScoreMarksProps = {
  ask: string
  marks: Mark[]
  onAnswer: (kind: Kind) => void
}

/** Once found, a button says which summary it was. It stays to keep focus. */
export const OverlapScoreMarks = ({
  ask,
  marks,
  onAnswer,
}: OverlapScoreMarksProps) => {
  const id = useId()
  return (
    <div
      role='group'
      aria-labelledby={id}
      className='@container grid grid-cols-[minmax(0,1fr)] gap-3'
    >
      <p id={id} className='font-medium'>
        {ask}
      </p>
      <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-3 @xl:flex @xl:flex-wrap'>
        {marks.map(({ kind, label, status }) => (
          <Button
            key={kind}
            variant='outline'
            disabled={status === 'found'}
            focusableWhenDisabled
            data-status={status}
            className='rounded-2xl! border-foreground/40! px-3! leading-tight text-balance data-disabled:opacity-100 data-[status=found]:border-success! data-[status=missed]:border-destructive! @xl:px-5!'
            onClick={() => onAnswer(kind)}
          >
            {status === 'found' ? (
              <CheckIcon className='size-5 shrink-0 text-success' />
            ) : null}
            {status === 'missed' ? (
              <CrossIcon className='size-5 shrink-0 text-destructive' />
            ) : null}
            <span className={cn('min-w-0', status !== 'open' && 'text-left')}>
              {label}
            </span>
          </Button>
        ))}
      </div>
    </div>
  )
}

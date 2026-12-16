import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabGoalProps } from '@/lib/labs/types'

/** Once the goal is reached its button stays, off, so it does not lose focus. */
export const LabGoal = ({
  locale,
  reached,
  text,
  hint,
  onGuess,
}: LabGoalProps) => (
  <div className='grid max-w-[68ch] grid-cols-[minmax(0,1fr)] gap-1 leading-relaxed text-pretty'>
    <p aria-live='polite'>
      {reached ? (
        <CheckIcon className='mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-success' />
      ) : null}
      <strong className='font-semibold'>
        {LAB_TEXT[reached ? 'goalReached' : 'goal'][locale]}.
      </strong>{' '}
      {text}
    </p>
    {hint && !reached ? (
      <p className='text-sm text-muted-foreground'>{hint}</p>
    ) : null}
    {onGuess ? (
      <Button
        className='mt-2 justify-self-start'
        disabled={reached}
        focusableWhenDisabled
        onClick={onGuess}
      >
        {LAB_TEXT.guess[locale]}
      </Button>
    ) : null}
  </div>
)

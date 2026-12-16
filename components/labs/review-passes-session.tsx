import { ReviewPassesIdea } from '@/components/labs/review-passes-idea'
import { CheckIcon } from '@/components/ui/check-icon'
import type { SessionView } from '@/lib/labs/review-passes/types'

/** Who reads the files below, and what it has in mind before it starts. */
export const ReviewPassesSession = ({ name, knows, isBiased }: SessionView) => (
  <div className='flex items-start gap-2.5 rounded-2xl border border-transparent bg-secondary px-3.5 py-2.5 text-sm leading-snug text-secondary-foreground'>
    {isBiased ? (
      <svg aria-hidden viewBox='-8 -8 16 16' className='size-5 shrink-0'>
        <ReviewPassesIdea x={0} y={0} at={null} />
      </svg>
    ) : (
      <CheckIcon className='size-5 shrink-0 text-success' />
    )}
    <p className='min-w-0 flex-1 text-pretty'>
      <span className='block font-medium'>{name}</span>
      {knows}
    </p>
  </div>
)

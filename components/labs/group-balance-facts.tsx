import { CheckIcon } from '@/components/ui/check-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'

type GroupBalanceFactsProps = {
  title: string
  /** What is recorded about everyone, in order. */
  facts: readonly string[]
  extra: { name: string; isRecorded: boolean; missing: string }
}

/** What the model gets about each person, and what nobody recorded. */
export const GroupBalanceFacts = ({
  title,
  facts,
  extra: { name, isRecorded, missing },
}: GroupBalanceFactsProps) => (
  <div className='grid gap-2'>
    <p className='text-sm font-medium'>{title}</p>
    <ul className='divide-y rounded-2xl border text-sm leading-snug'>
      {facts.map((fact) => (
        <li
          key={fact}
          className='flex items-center gap-2 px-3 py-1 @xl/lab:py-2.5'
        >
          <CheckIcon className='size-4 shrink-0 text-signal' />
          {fact}
        </li>
      ))}
      <li
        className={cn(
          'flex items-center gap-2 rounded-b-2xl px-3 py-1 transition-colors duration-300 @xl/lab:py-2.5',
          isRecorded ? 'bg-signal/10' : 'text-muted-foreground',
        )}
      >
        {isRecorded ? (
          <CheckIcon className='size-4 shrink-0 text-signal' />
        ) : (
          <DashIcon className='size-4 shrink-0' />
        )}
        {/* Both forms take the same place, so recording it moves nothing. */}
        <span className='grid items-center *:col-start-1 *:row-start-1'>
          <span
            aria-hidden={isRecorded}
            className={cn(isRecorded && 'invisible')}
          >
            {name} <span className='inline-block'>({missing})</span>
          </span>
          <span
            aria-hidden={!isRecorded}
            className={cn(!isRecorded && 'invisible')}
          >
            {name}
          </span>
        </span>
      </li>
    </ul>
  </div>
)

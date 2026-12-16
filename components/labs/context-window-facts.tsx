import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'
import type { FactView } from '@/lib/labs/context-window/types'

type ContextWindowFactsProps = { title: string; facts: readonly FactView[] }

/** What is left of each fact in the turn on screen, in Claude's words. */
export const ContextWindowFacts = ({
  title,
  facts,
}: ContextWindowFactsProps) => (
  <div className='grid content-start gap-2'>
    <p className='text-sm font-medium'>{title}</p>
    <ul className='grid gap-2.5'>
      {facts.map(({ id, letter, name, fate, isGood, state, text }) => {
        const isPending = fate === 'pending'
        const Icon = isGood
          ? CheckIcon
          : fate === 'vague'
            ? DashIcon
            : CrossIcon
        return (
          <li key={id} className='flex gap-2.5 text-sm leading-5'>
            <span
              className={cn(
                'mt-px inline-flex size-5 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold',
                isPending
                  ? 'border-dashed border-foreground/50'
                  : 'border-foreground bg-foreground text-background',
              )}
            >
              {letter}
            </span>
            <div className='min-w-0 flex-1'>
              <p className='flex flex-wrap items-center justify-between gap-x-3'>
                <span className='font-medium'>{name}</span>
                {isPending ? null : (
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 font-medium',
                      isGood ? 'text-success' : 'text-destructive',
                    )}
                  >
                    <Icon className='size-4' />
                    {state}
                  </span>
                )}
              </p>
              <p
                className={cn(
                  'text-pretty',
                  isPending && 'text-muted-foreground',
                )}
              >
                {text}
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  </div>
)

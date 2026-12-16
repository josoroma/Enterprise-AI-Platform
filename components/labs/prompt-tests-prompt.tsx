import { cn } from '@/lib/design/cn'
import type { PromptTestsView } from '@/lib/labs/prompt-tests/types'

/** The text the model gets. What the reader added has a bar beside it. */
export const PromptTestsPrompt = ({
  title,
  size,
  perDay,
  lines,
}: PromptTestsView['prompt']) => (
  <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-2 rounded-2xl border p-4 text-sm leading-relaxed'>
    <p className='flex flex-wrap items-baseline justify-between gap-x-4'>
      <span className='font-medium'>{title}</span>
      <span className='tabular-nums'>{size}</span>
    </p>
    {lines.map(({ id, text, isBase }) => (
      <p
        key={id}
        className={cn(
          'border-l-3 pl-3 text-pretty',
          isBase ? 'border-foreground/35' : 'border-signal',
        )}
      >
        {text}
      </p>
    ))}
    {perDay ? <p className='text-muted-foreground'>{perDay}</p> : null}
  </div>
)

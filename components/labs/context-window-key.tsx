import { ContextWindowSwatch } from '@/components/labs/context-window-swatch'
import { cn } from '@/lib/design/cn'
import type { KeyItem } from '@/lib/labs/context-window/types'

type ContextWindowKeyProps = { label: string; items: readonly KeyItem[] }

/** The legend, which also says what each part takes in the turn on screen. */
export const ContextWindowKey = ({ label, items }: ContextWindowKeyProps) => (
  <ul
    aria-label={label}
    className='grid grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] gap-x-3 gap-y-1 text-xs leading-5 @[40rem]:grid-cols-[repeat(3,auto)] @[40rem]:justify-between @[40rem]:gap-x-8 @[40rem]:gap-y-1.5 @[40rem]:text-sm'
  >
    {items.map(({ id, kind, name, short, tokens, isEmpty }) => (
      <li key={id} className='flex items-center gap-1.5 @[40rem]:gap-2'>
        <ContextWindowSwatch kind={kind} />
        <span className='min-w-0 flex-1'>
          <span className='@[40rem]:hidden'>{short}</span>
          <span className='hidden @[40rem]:inline'>{name}</span>
        </span>
        <span
          className={cn(
            'font-mono tabular-nums',
            isEmpty && 'text-muted-foreground',
          )}
        >
          {tokens}
        </span>
      </li>
    ))}
  </ul>
)

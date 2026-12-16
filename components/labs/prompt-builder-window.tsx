import type { Transition } from 'motion/react'

import { PromptBuilderBar } from '@/components/labs/prompt-builder-bar'
import { cn } from '@/lib/design/cn'
import type { PromptBuilderView } from '@/lib/labs/prompt-builder/types'

type PromptBuilderWindowProps = NonNullable<PromptBuilderView['window']> & {
  transition: Transition
}

/** How full the context window is, and what does not fit in it. */
export const PromptBuilderWindow = ({
  title,
  status,
  isOver,
  picture,
  narrow,
  wide,
  ...bar
}: PromptBuilderWindowProps) => (
  // On a phone the drawing around it makes room for the threads. This has none.
  <div className='ml-2 grid gap-2 sm:ml-0'>
    <p className='flex flex-wrap justify-between gap-x-2 text-sm'>
      <span className='font-medium'>{title}</span>
      <span className={cn('font-semibold', isOver && 'text-destructive')}>
        {status}
      </span>
    </p>
    {/* CSS picks the layout, so the static page is right before any script. */}
    <div role='img' aria-label={picture}>
      <PromptBuilderBar
        {...bar}
        drawing={narrow}
        className='max-w-md @min-[40rem]:hidden'
      />
      <PromptBuilderBar
        {...bar}
        drawing={wide}
        className='hidden @min-[40rem]:block'
      />
    </div>
  </div>
)

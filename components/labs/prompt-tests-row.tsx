import type { ReactNode } from 'react'

import { cn } from '@/lib/design/cn'
import { STRIP } from '@/lib/labs/prompt-tests/constants'

type PromptTestsRowProps = {
  /** What the row is about, in HTML so that it wraps and grows. */
  name: ReactNode
  narrow: ReactNode
  wide: ReactNode
  className?: string
}

/**
 * A name and its place in the drawing. With large browser text, the drawing
 * goes below the name instead of squeezing it.
 */
export const PromptTestsRow = ({
  name,
  narrow,
  wide,
  className,
}: PromptTestsRowProps) => (
  <span className={cn('flex flex-wrap @[18rem]:flex-nowrap', className)}>
    <span className='block w-full min-w-0 @[18rem]:w-auto @[18rem]:flex-1'>
      {name}
    </span>
    <span aria-hidden className={cn('ml-auto block shrink-0', STRIP)}>
      <span className='block @[38rem]:hidden'>{narrow}</span>
      <span className='hidden @[38rem]:block'>{wide}</span>
    </span>
  </span>
)

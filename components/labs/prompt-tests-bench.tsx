import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { STRIP } from '@/lib/labs/prompt-tests/constants'
import { placeBands } from '@/lib/labs/prompt-tests/drawing'
import type { Sheet } from '@/lib/labs/prompt-tests/types'

type PromptTestsBenchProps = {
  sheet: Sheet
  isWaiting: boolean
  transition: Transition
  className?: string
}

/**
 * What goes behind every row: a frame around the draft, dashed until it runs,
 * and a band down the version that the public gets.
 */
export const PromptTestsBench = ({
  sheet,
  isWaiting,
  transition,
  className,
}: PromptTestsBenchProps) => {
  const { draft, live } = placeBands(sheet)
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-y-0 right-0 hidden',
        STRIP,
        className,
      )}
    >
      {live ? (
        <motion.div
          initial={false}
          animate={live}
          transition={transition}
          className='absolute inset-y-0 rounded-xl border border-transparent bg-signal/10'
        />
      ) : null}
      <div
        style={draft}
        className={cn(
          'absolute inset-y-0 rounded-2xl border-[1.5px] transition-colors duration-300',
          isWaiting
            ? 'border-dashed border-foreground/60'
            : 'border-foreground/25 bg-muted/60',
        )}
      />
    </div>
  )
}

import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Sheet } from '@/lib/labs/prompt-tests/types'

type PromptTestsHeadProps = {
  sheet: Sheet
  hasMoved: boolean
  transition: Transition
}

/** The name of each run, and a pointer on the version the application uses. */
export const PromptTestsHead = ({
  sheet: { frame, columns, liveX },
  hasMoved,
  transition,
}: PromptTestsHeadProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${frame.head}`}
    className='block w-full overflow-visible'
  >
    {liveX === null ? null : (
      <motion.path
        initial={false}
        animate={{ x: liveX }}
        transition={transition}
        d='M-3 2h6a11 11 0 0 1 0 22L0 28-3 24a11 11 0 0 1 0-22z'
        className='fill-signal'
      />
    )}
    {columns.map(({ id, x, label, isNow, isLive }) => (
      <motion.text
        key={id}
        initial={hasMoved ? { x: frame.width } : false}
        animate={{ x }}
        transition={transition}
        y={13}
        dominantBaseline='central'
        textAnchor='middle'
        fontSize={isNow ? frame.nameFontSize : frame.fontSize}
        className={cn(
          'transition-[fill]',
          isNow && 'font-semibold',
          isLive ? 'fill-background font-semibold' : 'fill-foreground',
        )}
      >
        {label}
      </motion.text>
    ))}
  </svg>
)

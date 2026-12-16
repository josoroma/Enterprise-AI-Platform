import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { CLOSER, PART_CLASSES } from '@/lib/labs/inference-modes/constants'
import type { Closer } from '@/lib/labs/inference-modes/types'
import { placePart } from '@/lib/labs/inference-modes/utils'

type InferenceModesBarProps = Pick<Closer, 'limitAt' | 'parts'> & {
  layout: 'narrow' | 'wide'
  transition: Transition
  className: string
}

/** A wait or a size next to its limit. What goes past it enters the red zone. */
export const InferenceModesBar = ({
  layout,
  limitAt,
  parts,
  transition,
  className,
}: InferenceModesBarProps) => {
  const { width, height } = CLOSER[layout]
  const limit = limitAt * width
  return (
    <svg
      viewBox={`0 0 ${width} ${height + 6}`}
      className={cn('w-full', className)}
    >
      <rect
        x={0.5}
        y={0.5}
        width={width - 1}
        height={height - 1}
        rx={3}
        className='fill-none stroke-foreground/25'
      />
      <motion.rect
        initial={false}
        animate={{ attrX: limit, width: width - limit }}
        transition={transition}
        height={height}
        className='fill-destructive/20'
      />
      {/* Opaque, so a short part keeps its own color inside the red zone. */}
      <motion.rect
        initial={false}
        animate={{ width: (parts.at(-1)?.to ?? 0) * width }}
        transition={transition}
        y={4}
        height={height - 8}
        className='fill-card'
      />
      {parts.map((part) => {
        const bar = placePart(part, width)
        return (
          <motion.rect
            key={part.kind}
            initial={{ attrX: 0, width: 0 }}
            animate={{ attrX: bar.x, width: bar.width }}
            transition={transition}
            y={4}
            height={height - 8}
            className={PART_CLASSES[part.kind]}
          />
        )
      })}
      <motion.line
        initial={false}
        animate={{ x1: limit, x2: limit }}
        transition={transition}
        y2={height + 6}
        strokeWidth={2}
        className='stroke-foreground'
      />
    </svg>
  )
}

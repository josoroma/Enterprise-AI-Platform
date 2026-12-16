import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Wire } from '@/lib/labs/config-scope/types'

type ConfigScopeWireProps = {
  branches: Wire['branches']
  hasMoved: boolean
  transition: Transition
}

/**
 * From a file to every session that loads it. A wider line in the color of the
 * page goes under all of it, so that it does not seem to join the lines of
 * other files where they cross.
 */
export const ConfigScopeWire = ({
  branches,
  hasMoved,
  transition,
}: ConfigScopeWireProps) => {
  const grow = {
    initial: hasMoved ? { pathLength: 0 } : false,
    animate: { pathLength: 1 },
    transition,
  } as const
  return (
    <g aria-hidden className='pointer-events-none fill-none'>
      {branches.map(({ id, path }) => (
        <motion.path
          key={id}
          {...grow}
          d={path}
          strokeWidth={5}
          className='stroke-card'
        />
      ))}
      {branches.map(({ id, path, end, isChosen }) => (
        <g key={id}>
          <motion.path
            {...grow}
            d={path}
            strokeWidth={isChosen ? 2.5 : 1.75}
            className={cn(
              'transition-[stroke] duration-200',
              isChosen ? 'stroke-signal' : 'stroke-muted-foreground',
            )}
          />
          <motion.circle
            cx={end.x}
            cy={end.y}
            r={3}
            initial={hasMoved ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={transition}
            className={isChosen ? 'fill-signal' : 'fill-muted-foreground'}
          />
        </g>
      ))}
    </g>
  )
}

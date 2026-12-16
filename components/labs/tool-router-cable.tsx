import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { FATE_LOOKS } from '@/lib/labs/tool-router/constants'
import type { CableShape, Fate } from '@/lib/labs/tool-router/types'

type ToolRouterCableProps = {
  cable: CableShape
  fate: Fate
  isPicked: boolean
  transition: Transition
}

/**
 * A cable swings to its new tool. The edge around it, in the color of the card,
 * tells it apart where it crosses another. Broken lines are luck: the cable
 * itself, and the other way it could have gone.
 */
export const ToolRouterCable = ({
  cable: { d, end, twin },
  fate,
  isPicked,
  transition,
}: ToolRouterCableProps) => {
  const { stroke, fill } = FATE_LOOKS[fate]
  const width = isPicked ? 4 : 2.25
  return (
    <>
      {twin ? (
        <motion.path
          key={twin}
          d={twin}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={transition}
          strokeWidth={1.75}
          strokeDasharray='1 5'
          strokeLinecap='round'
          className='fill-none stroke-muted-foreground'
        />
      ) : null}
      <motion.path
        initial={false}
        animate={{ d }}
        transition={transition}
        strokeWidth={width + 3}
        className='fill-none stroke-card'
      />
      <motion.path
        initial={false}
        animate={{ d }}
        transition={transition}
        strokeWidth={width}
        strokeDasharray={fate === 'chance' ? '7 4' : undefined}
        className={cn('fill-none transition-[stroke]', stroke)}
      />
      <motion.circle
        initial={false}
        animate={{ cx: end.x, cy: end.y }}
        transition={transition}
        r={isPicked ? 5 : 3.5}
        strokeWidth={1.5}
        className={cn('stroke-card transition-[fill]', fill)}
      />
    </>
  )
}

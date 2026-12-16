import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { BranchView } from '@/lib/labs/decision-path/types'

type DecisionPathBranchProps = {
  branch: BranchView
  /** The radius of the cross. */
  mark: number
  transition: Transition
}

/** The answer of a branch, the way of the case along it, and its cross. */
export const DecisionPathBranch = ({
  branch: { path, label, gate, look },
  mark,
  transition,
}: DecisionPathBranchProps) => {
  const isTaken = look === 'taken'
  const reach = mark * 0.4
  return (
    <g fill='none'>
      <motion.path
        d={path}
        initial={false}
        animate={{ pathLength: isTaken ? 1 : 0, opacity: isTaken ? 1 : 0 }}
        transition={{
          ...transition,
          opacity: {
            duration: 0,
            delay: isTaken ? 0 : Number(transition.duration ?? 0),
          },
        }}
        className='stroke-signal stroke-[3.5]'
      />
      <text
        x={label.x}
        y={label.y}
        className={cn(
          'transition-[fill] duration-300',
          look === 'taken' && 'fill-foreground font-medium',
          look === 'open' && 'fill-signal font-medium',
          look === 'closed' && 'fill-destructive font-medium',
          look === 'ahead' && 'fill-foreground',
          look === 'aside' && 'fill-muted-foreground',
        )}
      >
        {label.text}
      </text>
      {look === 'closed' ? (
        <g transform={`translate(${gate.x} ${gate.y})`}>
          <circle r={mark} className='fill-destructive' />
          <path
            d={`M${-reach} ${-reach}l${2 * reach} ${2 * reach}m0 ${-2 * reach}l${-2 * reach} ${2 * reach}`}
            strokeLinecap='round'
            className='stroke-background stroke-[1.75]'
          />
        </g>
      ) : null}
    </g>
  )
}

import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { BracketView, Timing } from '@/lib/labs/trace-inspector/types'

type TraceInspectorBracketProps = {
  bracket: BracketView
  fill: Timing['fill']
}

/**
 * Joins the marks of this conversation to how many they are. The label lines up
 * with the end of the bracket that has more room beside it, so it stays inside.
 */
export const TraceInspectorBracket = ({
  bracket: { before, after, label },
  fill,
}: TraceInspectorBracketProps) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: fill.delay, duration: fill.duration }}
  >
    <div
      style={{ marginLeft: `${before}%`, marginRight: `${after}%` }}
      className='h-1.5 border-x border-b border-foreground'
    />
    <p
      style={
        before > after
          ? { paddingRight: `${after}%` }
          : { paddingLeft: `${before}%` }
      }
      className={cn(
        'mt-0.5 text-[0.8125rem] leading-4 font-medium',
        before > after && 'text-right',
      )}
    >
      {label}
    </p>
  </motion.div>
)

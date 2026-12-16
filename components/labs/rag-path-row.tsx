import { motion, type Transition } from 'motion/react'

import { RagPathTopics } from '@/components/labs/rag-path-topics'
import { cn } from '@/lib/design/cn'
import { ROW, TEXT, TOPICS } from '@/lib/labs/rag-path/constants'
import type { Frame, Row } from '@/lib/labs/rag-path/types'

type RagPathRowProps = {
  row: Row
  ranking: Frame['ranking']
  isShown: boolean
  transition: Transition
}

/**
 * A place in the ranking: its numbers and how similar it is. It keeps the code
 * of a passage that has left for the prompt.
 */
export const RagPathRow = ({
  row: { code, y, height, isSent, topics, bar, value },
  ranking,
  isShown,
  transition,
}: RagPathRowProps) => {
  const middle = y + height / 2
  const barX = ranking.x + ranking.bar.x
  return (
    <g>
      <rect
        x={ranking.x + ROW.inset}
        y={y}
        width={ROW.slot}
        height={height}
        rx={4}
        className={cn(
          'fill-none stroke-foreground/40 transition-opacity duration-300 [stroke-dasharray:3_3]',
          isShown && !isSent && 'opacity-0 delay-200',
        )}
      />
      <rect
        x={barX}
        y={middle - 0.5}
        width={ranking.bar.width}
        height={1}
        className='fill-foreground/25'
      />
      <g
        className={cn(
          'transition-opacity duration-300',
          isShown ? 'delay-200' : 'opacity-0',
        )}
      >
        <text
          x={ranking.x + ROW.inset + ROW.slot / 2}
          y={middle + TEXT.drop}
          textAnchor='middle'
          fontSize={TEXT.size}
          className='fill-foreground font-mono'
        >
          {isSent ? code : null}
        </text>
        <RagPathTopics
          topics={topics}
          baseline={middle + TOPICS.height / 2 - 1}
          isShown={isShown}
        />
        <motion.rect
          initial={false}
          animate={{ width: isShown ? bar : 0 }}
          transition={transition}
          x={barX}
          y={middle - 4}
          height={8}
          rx={2}
          className={cn(
            'transition-colors duration-300',
            isSent ? 'fill-signal' : 'fill-muted-foreground',
          )}
        />
        <text
          x={ranking.x + ranking.width - ROW.inset - 1}
          y={middle + TEXT.drop}
          textAnchor='end'
          fontSize={TEXT.size}
          className={cn('fill-foreground font-mono', isSent && 'font-semibold')}
        >
          {value}
        </text>
      </g>
    </g>
  )
}

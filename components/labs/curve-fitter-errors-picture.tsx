import { motion, type Transition } from 'motion/react'

import { CurveFitterTrail } from '@/components/labs/curve-fitter-trail'
import { cn } from '@/lib/design/cn'
import { COLUMN_WIDTH } from '@/lib/labs/curve-fitter/constants'
import type { ErrorDrawing } from '@/lib/labs/curve-fitter/types'

type CurveFitterErrorsPictureProps = {
  drawing: ErrorDrawing
  transition: Transition
  className?: string
}

export const CurveFitterErrorsPicture = ({
  drawing: { frame, columns, known, fresh },
  transition,
  className,
}: CurveFitterErrorsPictureProps) => {
  const { width, height, fontSize, box } = frame
  const floor = box.top + box.height
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      fontSize={fontSize}
      className={cn('w-full', className)}
    >
      <motion.rect
        y={1}
        width={COLUMN_WIDTH}
        height={height - 2}
        rx={6}
        initial={false}
        animate={{ attrX: known.now.x - COLUMN_WIDTH / 2 }}
        transition={transition}
        className='fill-signal/12 stroke-signal/60'
      />
      <line
        x2={width}
        transform={`translate(0 ${floor})`}
        className='stroke-foreground/50'
      />
      {columns.map(({ complexity, x, isNow }) => (
        <text
          key={complexity}
          x={x}
          y={height - 5}
          textAnchor='middle'
          className={cn(
            'tabular-nums',
            isNow ? 'fill-foreground font-semibold' : 'fill-muted-foreground',
          )}
        >
          {complexity}
        </text>
      ))}
      <CurveFitterTrail kind='known' trail={known} transition={transition} />
      {fresh ? (
        <CurveFitterTrail kind='fresh' trail={fresh} transition={transition} />
      ) : null}
    </svg>
  )
}

import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import {
  MOVE_SECONDS,
  WRITE_GAP_SECONDS,
} from '@/lib/labs/next-token/constants'
import type { Tiles } from '@/lib/labs/next-token/types'

type NextTokenTilesProps = {
  drawing: Tiles
  lastLimit: number
  isStill: boolean
  className?: string
}

export const NextTokenTiles = ({
  drawing: { frame, height, tiles, end, spares, barrier },
  lastLimit,
  isStill,
  className,
}: NextTokenTilesProps) => {
  const slide = {
    duration: isStill ? 0 : MOVE_SECONDS,
    ease: 'easeOut',
  } as const
  const radius = frame.height / 4
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('w-full font-mono select-none', className)}
    >
      {tiles.map(({ index, text, x, y, width, isWritten }) => (
        <g key={index} transform={`translate(${x} ${y})`}>
          <rect
            width={width}
            height={frame.height}
            rx={radius}
            className='fill-none stroke-foreground/45 [stroke-dasharray:3_3]'
          />
          <motion.rect
            initial={false}
            animate={{ opacity: isWritten ? 1 : 0 }}
            transition={{
              ...slide,
              delay:
                isWritten && !isStill
                  ? Math.max(0, index - lastLimit) * WRITE_GAP_SECONDS
                  : 0,
            }}
            width={width}
            height={frame.height}
            rx={radius}
            strokeWidth={1.5}
            className='fill-secondary stroke-muted-foreground'
          />
          <text
            x={width / 2}
            y={frame.height / 2}
            textAnchor='middle'
            dominantBaseline='central'
            textLength={text.length * frame.column}
            lengthAdjust='spacingAndGlyphs'
            fontSize={frame.fontSize}
            className={cn(
              '@max-[17rem]:text-[15px]',
              isWritten ? 'fill-foreground' : 'fill-muted-foreground',
            )}
          >
            {text}
          </text>
        </g>
      ))}
      {end ? (
        <g
          transform={`translate(${end.x} ${end.y + (frame.height - frame.end) / 2})`}
        >
          <circle
            cx={frame.end / 2}
            cy={frame.end / 2}
            r={frame.end / 2 - 0.5}
            className='fill-success'
          />
          <path
            d='m5.2 9.4 2.6 2.6 5-5.2'
            transform={`scale(${frame.end / 18})`}
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
            className='fill-none stroke-background'
          />
        </g>
      ) : null}
      {spares.map(({ x, y }) => (
        <rect
          key={`${x} ${y}`}
          x={x}
          y={y + (frame.height - frame.spare) / 2}
          width={frame.spare}
          height={frame.spare}
          rx={2}
          className='fill-none stroke-foreground/60'
        />
      ))}
      <motion.g
        initial={false}
        animate={{ x: barrier.x, y: barrier.y }}
        transition={slide}
      >
        <path
          d={`M0 -4V${frame.height + 4}`}
          strokeWidth={3.5}
          strokeLinecap='round'
          className={end ? 'stroke-signal' : 'stroke-destructive'}
        />
      </motion.g>
    </svg>
  )
}

import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import {
  FALL_GAP_SECONDS,
  FALL_SECONDS,
  MOVE_SECONDS,
} from '@/lib/labs/next-token/constants'
import type { Stairs, StairsView } from '@/lib/labs/next-token/types'

type NextTokenStepsProps = Omit<
  StairsView,
  'textId' | 'narrow' | 'wide' | 'description'
> & {
  stairs: Stairs
  className?: string
}

export const NextTokenSteps = ({
  stairs: { frame, height, steps, balls },
  labels,
  whole,
  round,
  fallFrom,
  isStill,
  className,
}: NextTokenStepsProps) => {
  const right = frame.width - frame.inset
  const middle = frame.width / 2
  const { ruler } = frame
  const slide = {
    duration: isStill ? 0 : MOVE_SECONDS,
    ease: 'easeOut',
  } as const
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('w-full select-none', className)}
    >
      <path
        d={`M${frame.inset} ${ruler - 4}v8M${right} ${ruler - 4}v8M${frame.inset} ${ruler}H${right}`}
        className='stroke-foreground/50'
      />
      <text
        x={middle}
        y={ruler}
        textAnchor='middle'
        dominantBaseline='central'
        fontSize={frame.smallSize}
        className='fill-muted-foreground stroke-card stroke-[10] [paint-order:stroke] [stroke-linejoin:round] @max-[17rem]:text-[14.7px]'
      >
        {whole}
      </text>
      {steps.map(({ index, x, y, width, ghost }) => (
        <g key={index}>
          <path
            d={`M${frame.inset} ${y + frame.bar}H${right}`}
            className='stroke-foreground/20'
          />
          {index > 0 && width > 0 ? (
            <motion.line
              initial={false}
              animate={{ x1: x, x2: x }}
              transition={slide}
              y1={y - frame.lane - frame.label}
              y2={y}
              className='stroke-foreground/20'
            />
          ) : null}
          {ghost ? (
            <rect
              x={ghost.x}
              y={y}
              width={ghost.width}
              height={frame.bar}
              rx={1.5}
              className='fill-none stroke-foreground/60 [stroke-dasharray:3_2]'
            />
          ) : null}
          <motion.rect
            initial={false}
            animate={{ x, width }}
            transition={slide}
            y={y}
            height={frame.bar}
            rx={1.5}
            className='fill-signal'
          />
        </g>
      ))}
      {balls.map(({ index, x, y }) => {
        const isNew = fallFrom !== null && index >= fallFrom
        const isLast = index === balls.length - 1
        return (
          <motion.g
            key={`${round} ${index}`}
            initial={isNew && !isStill ? { x, y: frame.head } : false}
            animate={{ x, y }}
            transition={
              isNew && !isStill
                ? {
                    duration: FALL_SECONDS,
                    ease: 'easeIn',
                    delay: (index - fallFrom) * FALL_GAP_SECONDS,
                  }
                : slide
            }
          >
            <circle
              r={frame.radius}
              className='fill-foreground stroke-card stroke-1'
            />
            {isLast ? (
              <circle
                r={frame.radius + 2.5}
                className='fill-none stroke-foreground stroke-[1.5]'
              />
            ) : null}
          </motion.g>
        )
      })}
      {steps.map(({ index, y }) => {
        const label = labels[index]
        const line = y - frame.lane - frame.label / 2 + 0.5 * frame.fontSize
        return label ? (
          <g
            key={index}
            className={cn(
              'fill-foreground',
              // The edge of a bar can pass behind the text of its row. On a
              // word that is crossed out, this would cover the letters.
              !label.isRemoved &&
                'stroke-card stroke-4 [paint-order:stroke] [stroke-linejoin:round]',
            )}
          >
            <text
              x={frame.inset}
              y={line}
              fontSize={frame.fontSize}
              className='@max-[17rem]:text-[15px]'
            >
              <tspan
                className={cn(label.isRemoved ? 'line-through' : 'font-medium')}
              >
                {label.word}
              </tspan>
              <tspan
                dx={8}
                fontSize={frame.smallSize}
                className='@max-[17rem]:text-[14.7px]'
              >
                {label.chance}
              </tspan>
            </text>
            {label.count === null ? null : (
              <text
                x={right}
                y={line}
                textAnchor='end'
                fontSize={frame.smallSize}
                className='@max-[17rem]:text-[14.7px]'
              >
                {label.count}
              </text>
            )}
          </g>
        ) : null
      })}
    </svg>
  )
}

import { AnimatePresence, motion, type Transition } from 'motion/react'

import { RetentionTimelineBadge } from '@/components/labs/retention-timeline-badge'
import { RetentionTimelineSpot } from '@/components/labs/retention-timeline-spot'
import { cn } from '@/lib/design/cn'
import { MAP } from '@/lib/labs/retention-timeline/constants'
import type { MapPicture } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineMapProps = {
  area: string
  picture: MapPicture
  description: string
  transition: Transition
}

/** One area with a border, and the lines a request may follow from its data. */
export const RetentionTimelineMap = ({
  area,
  picture: { world, places, others, links, number, isMet },
  description,
  transition,
}: RetentionTimelineMapProps) => (
  <svg
    role='img'
    aria-label={description}
    viewBox={`0 0 ${MAP.width} ${MAP.height}`}
    className='block h-auto w-full text-[14.8px] select-none @[19rem]/lab:text-[13px]'
  >
    <rect
      x={0.5}
      y={0.5}
      width={MAP.width - 1}
      height={MAP.height - 1}
      rx={16}
      className='fill-secondary stroke-transparent'
    />
    <rect
      {...MAP.area}
      rx={26}
      strokeWidth={2}
      className={cn(
        'fill-card transition-colors',
        isMet ? 'stroke-success' : 'stroke-foreground/60',
      )}
    />
    {/* The lines of the static page are whole. Only new ones are drawn. */}
    <AnimatePresence initial={false}>
      {links.map(({ id, d, state }) => (
        <motion.path
          key={id}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={transition}
          d={d}
          strokeWidth={1.75}
          className={cn(
            'fill-none',
            state === 'breaks' ? 'stroke-destructive' : 'stroke-signal',
          )}
        />
      ))}
    </AnimatePresence>
    <text
      {...MAP.title}
      textAnchor='middle'
      className='fill-foreground font-semibold'
    >
      {area}
    </text>
    {world.map((line, index) => (
      <text
        key={line}
        x={MAP.world.x}
        y={MAP.world.y + index * MAP.lineHeight}
        className='fill-foreground'
      >
        {line}
      </text>
    ))}
    {others.map(({ id, x, y, state }) => (
      <g key={id} transform={`translate(${x} ${y})`}>
        <RetentionTimelineSpot state={state} isStored={false} />
      </g>
    ))}
    {places.map(({ id, x, y, lines, nameY, isStored, isInside, state }) => (
      <g key={id} transform={`translate(${x} ${y})`}>
        <RetentionTimelineSpot state={state} isStored={isStored} />
        {lines.map((line, index) => (
          <text
            key={line}
            y={nameY + index * MAP.lineHeight}
            textAnchor='middle'
            className={cn(
              'fill-foreground stroke-4 [paint-order:stroke] [stroke-linejoin:round]',
              isInside ? 'stroke-card' : 'stroke-secondary',
              isStored && 'font-semibold',
            )}
          >
            {line}
          </text>
        ))}
      </g>
    ))}
    {number === null ? null : (
      <g transform={`translate(${MAP.badge.x} ${MAP.badge.y})`}>
        <RetentionTimelineBadge number={number} radius={9} isMet={isMet} />
      </g>
    )}
  </svg>
)

import { motion, type Transition } from 'motion/react'
import type { KeyboardEvent } from 'react'

import { DatasetCuratorBadge } from '@/components/labs/dataset-curator-badge'
import { DatasetCuratorShape } from '@/components/labs/dataset-curator-shape'
import { cn } from '@/lib/design/cn'
import { OPEN_LOOKS, TILE_LOOKS } from '@/lib/labs/dataset-curator/constants'
import type { Frame, Place, TileView } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorTileProps = {
  tile: TileView
  place: Place
  frame: Frame
  transition: Transition
  onOpen: (id: string) => void
  onKeyDown: (event: KeyboardEvent<SVGElement>, id: string) => void
}

/** One example: its number, the shape of what it teaches and how it stands. */
export const DatasetCuratorTile = ({
  tile: { id, number, shape, status, isOpen, name },
  place,
  frame: { hit, radius, numberSize },
  transition,
  onOpen,
  onKeyDown,
}: DatasetCuratorTileProps) => {
  const looks = isOpen ? OPEN_LOOKS[status] : TILE_LOOKS[status]
  return (
    <motion.g initial={false} animate={place} transition={transition}>
      <rect
        role='button'
        tabIndex={isOpen ? 0 : -1}
        aria-label={name}
        aria-pressed={isOpen}
        data-example={id}
        x={-hit / 2}
        y={-hit / 2}
        width={hit}
        height={hit}
        onClick={() => onOpen(id)}
        onKeyDown={(event) => onKeyDown(event, id)}
        className='peer cursor-pointer touch-manipulation fill-transparent outline-none'
      />
      <g
        aria-hidden
        className='pointer-events-none opacity-0 peer-focus-visible:opacity-100'
      >
        <DatasetCuratorShape
          shape={shape}
          radius={radius + 4.5}
          transition={transition}
          className='fill-none stroke-signal stroke-[2.5]'
        />
      </g>
      <g
        aria-hidden
        className='pointer-events-none peer-hover:[&_rect]:stroke-[2.5]'
      >
        <DatasetCuratorShape
          shape={shape}
          radius={radius}
          transition={transition}
          className={cn('stroke-[1.5] transition-[fill,stroke]', looks.shape)}
        />
        <text
          y={numberSize * 0.36}
          textAnchor='middle'
          fontSize={numberSize}
          className={cn('font-mono font-semibold', looks.number)}
        >
          {number}
        </text>
        <DatasetCuratorBadge
          status={status}
          x={radius * 0.82}
          y={-radius * 0.82}
        />
      </g>
    </motion.g>
  )
}

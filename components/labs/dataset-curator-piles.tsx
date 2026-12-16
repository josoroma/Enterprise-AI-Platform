import type { Transition } from 'motion/react'
import type { KeyboardEvent } from 'react'

import { DatasetCuratorFall } from '@/components/labs/dataset-curator-fall'
import { DatasetCuratorTile } from '@/components/labs/dataset-curator-tile'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { DATASET_CURATOR_TEXT } from '@/lib/labs/dataset-curator/constants'
import type { Piles, TileView } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorPilesProps = {
  locale: Locale
  piles: Piles
  tiles: TileView[]
  name: string
  /** The examples that fall into the model after a training. */
  fed: string[]
  runs: number
  still: boolean
  transition: Transition
  onOpen: (id: string) => void
  onTileKeyDown: (event: KeyboardEvent<SVGElement>, id: string) => void
  className: string
}

/** A column for each topic. The examples in it stand on the model below. */
export const DatasetCuratorPiles = ({
  locale,
  piles: { frame, height, top, lanes, places },
  tiles,
  name,
  fed,
  runs,
  still,
  transition,
  onOpen,
  onTileKeyDown,
  className,
}: DatasetCuratorPilesProps) => {
  const { corner } = frame.lane
  return (
    // What falls leaves by the lower edge, behind the model.
    <svg
      role='group'
      aria-label={name}
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('h-auto w-full overflow-visible select-none', className)}
    >
      <g aria-hidden>
        {lanes.map(({ id, x, width, label }) => (
          <g key={id}>
            <path
              d={`M${x - width / 2} ${height}V${top + corner}a${corner} ${corner} 0 0 1 ${corner} ${-corner}h${width - 2 * corner}a${corner} ${corner} 0 0 1 ${corner} ${corner}V${height}Z`}
              className='fill-foreground/6'
            />
            {label.map(({ text, y }) => (
              <text
                key={y}
                x={x}
                y={y}
                textAnchor='middle'
                fontSize={frame.label.size}
                className='fill-foreground font-medium'
              >
                {text}
              </text>
            ))}
          </g>
        ))}
        {still
          ? null
          : tiles
              .filter(({ id }) => fed.includes(id))
              .map(({ id, shape }) => {
                const place = places[id]
                return place ? (
                  <DatasetCuratorFall
                    key={`${runs}-${id}`}
                    shape={shape}
                    from={place}
                    to={height + 16}
                    frame={frame}
                  />
                ) : null
              })}
      </g>
      <g
        role='toolbar'
        aria-label={DATASET_CURATOR_TEXT.examples[locale]}
        data-size={frame.size}
      >
        {tiles.map((tile) => {
          const place = places[tile.id]
          return place ? (
            <DatasetCuratorTile
              key={tile.id}
              tile={tile}
              place={place}
              frame={frame}
              transition={transition}
              onOpen={onOpen}
              onKeyDown={onTileKeyDown}
            />
          ) : null
        })}
      </g>
    </svg>
  )
}

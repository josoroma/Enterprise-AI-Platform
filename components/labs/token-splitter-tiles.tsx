import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Drawing } from '@/lib/labs/token-splitter/types'

type TokenSplitterTilesProps = {
  drawing: Drawing
  transition: Transition
  className?: string
}

export const TokenSplitterTiles = ({
  drawing: { frame, height, cells },
  transition,
  className,
}: TokenSplitterTilesProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${height}`}
    className={cn('w-full font-mono', className)}
  >
    {cells.map(({ index, y, tile }) => (
      <motion.g
        key={index}
        initial={false}
        animate={{ x: tile.x, y, opacity: tile.shown ? 1 : 0 }}
        transition={transition}
      >
        <motion.rect
          initial={false}
          animate={{ width: tile.width }}
          transition={transition}
          height={frame.tileHeight}
          rx={frame.tileHeight / 4}
          strokeWidth={1.5}
          className={cn(
            'transition-colors',
            tile.seam === null
              ? 'fill-secondary stroke-foreground/50'
              : 'fill-signal/12 stroke-signal',
          )}
        />
        {tile.seam === null ? null : (
          <path
            d={`M${tile.seam} 0v${frame.notch}M${tile.seam} ${frame.tileHeight}v${-frame.notch}`}
            strokeWidth={1.5}
            className='stroke-signal'
          />
        )}
        {tile.id === null ? null : (
          <text
            x={tile.width / 2}
            y={frame.tileHeight + frame.idOffset}
            textAnchor='middle'
            fontSize={frame.idFontSize}
            className='fill-muted-foreground'
          >
            {tile.id}
          </text>
        )}
      </motion.g>
    ))}
    {cells.map(({ index, character, x, y, width }) => (
      <motion.g
        key={index}
        initial={false}
        animate={{ x, y: y + frame.tileHeight / 2 }}
        transition={transition}
      >
        {character === ' ' ? (
          <path
            d='M-3.5 2v3.5h7V2'
            fill='none'
            strokeWidth={1.5}
            className='stroke-muted-foreground'
          />
        ) : (
          <text
            textAnchor='middle'
            dominantBaseline='central'
            textLength={width}
            lengthAdjust='spacingAndGlyphs'
            fontSize={frame.fontSize}
            className='fill-foreground'
          >
            {character}
          </text>
        )}
      </motion.g>
    ))}
  </svg>
)

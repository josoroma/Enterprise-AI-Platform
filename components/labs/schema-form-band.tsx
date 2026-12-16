import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { BandView, Frame, Moves } from '@/lib/labs/schema-form/types'

type SchemaFormBandProps = { band: BandView; frame: Frame; moves: Moves }

/** A field of the schema, laid across the four invoices. */
export const SchemaFormBand = ({
  band: { top, height, lines },
  frame: { width, font },
  moves: { hasMoved, transition },
}: SchemaFormBandProps) => (
  <>
    <motion.rect
      x={0.75}
      y={top}
      width={width - 1.5}
      rx={10}
      initial={false}
      animate={{ height }}
      transition={transition}
      strokeWidth={1.5}
      className='fill-card stroke-signal'
    />
    <motion.rect
      x={0.75}
      y={top}
      width={width - 1.5}
      rx={10}
      initial={false}
      animate={{ height }}
      transition={transition}
      className='fill-signal/10'
    />
    {lines.map(({ id, text, x, y, anchor, look }) => (
      <motion.text
        key={`${id}-${text}`}
        initial={hasMoved ? { opacity: 0, y } : false}
        animate={{ opacity: 1, y }}
        transition={transition}
        x={x}
        textAnchor={anchor}
        fontSize={look === 'name' ? font.code : font.type}
        className={cn(
          'font-mono',
          look === 'name' && 'fill-foreground font-semibold',
          look === 'type' && 'fill-foreground',
          look === 'new' && 'fill-signal font-semibold',
        )}
      >
        {text}
      </motion.text>
    ))}
  </>
)

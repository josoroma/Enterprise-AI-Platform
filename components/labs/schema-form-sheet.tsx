import { motion } from 'motion/react'

import { SchemaFormBand } from '@/components/labs/schema-form-band'
import { SchemaFormChecks } from '@/components/labs/schema-form-checks'
import { SchemaFormPaper } from '@/components/labs/schema-form-paper'
import { SchemaFormSlot } from '@/components/labs/schema-form-slot'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import type { SchemaFormSpec } from '@/lib/labs/schema-form/schema'
import type { Drawing, Moves } from '@/lib/labs/schema-form/types'

type SchemaFormSheetProps = {
  locale: Locale
  invoices: SchemaFormSpec['invoices']
  drawing: Drawing
  moves: Moves
  /** What it shows now, in words. */
  description: string
}

/** The schema laid over the invoices, with each value under its source. */
export const SchemaFormSheet = ({
  locale,
  invoices,
  drawing,
  moves,
  description,
}: SchemaFormSheetProps) => {
  const { frame, papers, bands } = drawing
  const { font, print, width, height } = frame
  return (
    <svg
      role='img'
      aria-label={description}
      viewBox={`0 0 ${width} ${height}`}
      className='block w-full overflow-visible'
    >
      {papers.map((paper, index) => (
        <SchemaFormPaper
          key={paper.id}
          paper={paper}
          supplier={invoices[index]?.supplier ?? ''}
          font={font}
          nameAt={print.name}
        />
      ))}
      {bands.map((band) => (
        <SchemaFormBand key={band.id} band={band} frame={frame} moves={moves} />
      ))}
      {papers.map(({ id, slots, sum }) => (
        <g key={id}>
          {slots.map((slot) => (
            <SchemaFormSlot
              key={slot.id}
              slot={slot}
              fontSize={font.code}
              moves={moves}
            />
          ))}
          {sum ? (
            <g transform={`translate(${sum.x} ${sum.y})`}>
              <motion.text
                initial={{ opacity: 0, y: print.goods - sum.y }}
                animate={{ opacity: 1, y: 0 }}
                transition={moves.transition}
                textAnchor='end'
                fontSize={font.print}
                className={cn(
                  'font-semibold',
                  sum.isRight ? 'fill-foreground' : 'fill-destructive',
                )}
              >
                {sum.text}
              </motion.text>
            </g>
          ) : null}
        </g>
      ))}
      <SchemaFormChecks locale={locale} drawing={drawing} moves={moves} />
    </svg>
  )
}

import { motion } from 'motion/react'

import { SchemaFormMark } from '@/components/labs/schema-form-mark'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { SCHEMA_FORM_TEXT } from '@/lib/labs/schema-form/constants'
import type { Drawing, Moves } from '@/lib/labs/schema-form/types'

type SchemaFormChecksProps = {
  locale: Locale
  drawing: Drawing
  moves: Moves
}

/** What the schema checks, which is always right, and what it cannot see. */
export const SchemaFormChecks = ({
  locale,
  drawing: { frame, papers },
  moves: { hasMoved, transition },
}: SchemaFormChecksProps) => {
  const { checks, gutter, font } = frame
  return (['fits', 'faithful'] as const).map((row) => (
    <g key={row}>
      <text
        x={gutter > 0 ? 8 : 5}
        y={checks[row] + checks.label}
        fontSize={font.print}
        className='fill-foreground font-medium'
      >
        {pick(SCHEMA_FORM_TEXT[row], locale)}
      </text>
      {papers.map(({ id, x, width, fits, isFaithful }) => {
        const isGood = row === 'fits' ? fits : isFaithful
        return (
          <g key={id} transform={`translate(${x + width / 2} ${checks[row]})`}>
            <motion.g
              key={String(isGood)}
              initial={hasMoved ? { scale: 0.3, opacity: 0 } : false}
              animate={{ scale: 1, opacity: 1 }}
              transition={transition}
            >
              <SchemaFormMark isGood={isGood} radius={checks.radius} />
            </motion.g>
          </g>
        )
      })}
    </g>
  ))
}

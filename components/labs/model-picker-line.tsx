import { motion, type Transition } from 'motion/react'

import type { Locale } from '@/lib/i18n/types'
import { MODEL_PICKER_TEXT } from '@/lib/labs/model-picker/constants'

type ModelPickerLineProps = {
  locale: Locale
  minimum: number
  order: number
  above: number
  transition: Transition
}

/** The minimum quality, in its place among the qualities of the rows. */
export const ModelPickerLine = ({
  locale,
  minimum,
  order,
  above,
  transition,
}: ModelPickerLineProps) => (
  <motion.div
    aria-hidden
    layout='position'
    layoutDependency={above}
    transition={transition}
    style={{ order }}
    data-set={minimum > 0 ? '' : undefined}
    className='group flex items-center gap-2 py-0.5 text-muted-foreground data-set:text-signal @xl:gap-3'
  >
    <span className='w-7 font-mono text-sm leading-5 font-semibold tabular-nums @xl:w-9'>
      {minimum}
    </span>
    <span className='flex-1 border-t-2 border-foreground/25 group-data-set:border-signal' />
    <span className='text-xs font-medium'>
      {MODEL_PICKER_TEXT.line[locale]}
    </span>
  </motion.div>
)

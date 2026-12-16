import { PART_CLASSES } from '@/lib/labs/inference-modes/constants'
import type { WaitPart } from '@/lib/labs/inference-modes/types'

type InferenceModesSwatchProps = { kind: WaitPart['kind'] }

export const InferenceModesSwatch = ({ kind }: InferenceModesSwatchProps) => (
  <svg aria-hidden viewBox='0 0 14 14' className='mt-[0.2em] size-3.5 shrink-0'>
    <rect
      x={1}
      y={1}
      width={12}
      height={12}
      rx={2}
      className={PART_CLASSES[kind]}
    />
  </svg>
)

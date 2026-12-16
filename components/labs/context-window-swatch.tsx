import { KIND_FILLS } from '@/lib/labs/context-window/constants'
import type { Kind } from '@/lib/labs/context-window/types'

type ContextWindowSwatchProps = { kind: Kind }

/** The color of a block, with the lines that mark a summary. */
export const ContextWindowSwatch = ({ kind }: ContextWindowSwatchProps) => (
  <svg aria-hidden viewBox='0 0 14 14' className='size-3.5 shrink-0'>
    <rect
      x={0.75}
      y={0.75}
      width={12.5}
      height={12.5}
      rx={2.5}
      strokeWidth={1.5}
      className={KIND_FILLS[kind]}
    />
    {kind === 'summary' ? (
      <path
        d='M3.5 5h7M3.5 9h5'
        strokeWidth={1.5}
        className='fill-none stroke-signal'
      />
    ) : null}
  </svg>
)

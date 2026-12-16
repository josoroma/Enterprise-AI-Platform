import { cn } from '@/lib/design/cn'
import { SPOTS, STORED } from '@/lib/labs/retention-timeline/constants'
import type { SpotState } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineSpotProps = { state: SpotState; isStored: boolean }

/** A Region: a document where the data is kept, a dot anywhere else. */
export const RetentionTimelineSpot = ({
  state,
  isStored,
}: RetentionTimelineSpotProps) =>
  isStored ? (
    <>
      <rect
        x={-13}
        y={-13}
        width={26}
        height={26}
        rx={7}
        className={cn('stroke-2', STORED[state])}
      />
      <path
        d='M-5 -7.5H2L5.5 -4V7.5H-5ZM-2 -1H2.5M-2 3H2.5'
        strokeWidth={1.5}
        strokeLinejoin='round'
        strokeLinecap='round'
        className='fill-none stroke-background'
      />
      {/* The model may always work where the data is. */}
      <circle
        cx={13}
        cy={-11}
        r={6}
        strokeWidth={2}
        className={cn('transition-colors', STORED[state])}
      />
    </>
  ) : (
    <circle
      r={5}
      strokeWidth={1.5}
      className={cn('transition-colors', SPOTS[state])}
    />
  )

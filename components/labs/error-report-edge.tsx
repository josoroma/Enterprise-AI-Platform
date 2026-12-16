import { TEETH } from '@/lib/labs/error-report/constants'

/** The torn end of the paper, as wide as it is. */
export const ErrorReportEdge = () => (
  <svg
    aria-hidden
    viewBox={`0 0 ${TEETH * 2} 2`}
    preserveAspectRatio='none'
    className='mx-3 h-2 w-[calc(100%-1.5rem)] overflow-visible'
  >
    <path
      d={`M0 0${'l1 2 1-2'.repeat(TEETH)}`}
      vectorEffect='non-scaling-stroke'
      strokeLinejoin='round'
      className='fill-background stroke-foreground/25'
    />
  </svg>
)

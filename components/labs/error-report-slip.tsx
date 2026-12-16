import type { Point } from '@/lib/labs/error-report/types'

type ErrorReportSlipProps = { place: Point }

/** The result on its way, as a small piece of the same paper. */
export const ErrorReportSlip = ({ place: [x, y] }: ErrorReportSlipProps) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d='M-7-9H7V8l-2.33-2.5L2.33 8 0 5.5-2.33 8l-2.34-2.5L-7 8z'
      strokeWidth={1.75}
      strokeLinejoin='round'
      className='fill-background stroke-signal'
    />
    <path
      d='M-3.5-5h7M-3.5-1.5h4.5'
      strokeWidth={1.75}
      strokeLinecap='round'
      className='stroke-signal'
    />
  </g>
)

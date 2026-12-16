import { STRIP } from '@/lib/labs/inference-modes/constants'
import { placeRequest } from '@/lib/labs/inference-modes/utils'

type InferenceModesPinProps = {
  /** A moment, as a share of the day. */
  arrivesAt: number
  height: number
  /** On the line of requests, a dot marks the one that is opened up below. */
  hasDot?: boolean
}

/** Leads the eye down the strips, from the slowest request to its closer look. */
export const InferenceModesPin = ({
  arrivesAt,
  height,
  hasDot = false,
}: InferenceModesPinProps) => (
  <g transform={`translate(${placeRequest(arrivesAt)})`}>
    <path
      d={`M0 ${hasDot ? STRIP.dot : 0}V${height}`}
      strokeWidth={hasDot ? STRIP.mark : 1.5}
      className={
        hasDot ? 'stroke-signal' : 'stroke-signal [stroke-dasharray:2_2]'
      }
    />
    {hasDot ? (
      <circle cy={STRIP.dot} r={STRIP.dot} className='fill-signal' />
    ) : null}
  </g>
)

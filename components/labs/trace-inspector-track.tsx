import { motion } from 'motion/react'

import { TraceInspectorBreak } from '@/components/labs/trace-inspector-break'
import { TraceInspectorEnd } from '@/components/labs/trace-inspector-end'
import { TraceInspectorRails } from '@/components/labs/trace-inspector-rails'
import { TraceInspectorSpot } from '@/components/labs/trace-inspector-spot'
import { TraceInspectorStop } from '@/components/labs/trace-inspector-stop'
import { TraceInspectorTrain } from '@/components/labs/trace-inspector-train'
import { cn } from '@/lib/design/cn'
import type { Timing, TrackView } from '@/lib/labs/trace-inspector/types'
import { setSpot } from '@/lib/labs/trace-inspector/utils'

type TraceInspectorTrackProps = {
  track: TrackView
  timing: Timing
  /** Runs to the right above the steps, instead of down beside them. */
  isWide: boolean
  className: string
}

/** Seen from above. It ends one gap after the last step, to keep the rhythm. */
export const TraceInspectorTrack = ({
  track: { run, from, train, isOff, hasArrived, stops, ...track },
  timing,
  isWide,
  className,
}: TraceInspectorTrackProps) => (
  <div
    className={cn(
      'absolute',
      isWide
        ? 'top-0 left-0 h-[calc(var(--u)*3.5)] w-[calc(100%+var(--u)*0.625)]'
        : 'top-0 left-0 h-[calc(100%+var(--u)*0.625)] w-[calc(var(--u)*3.5)]',
      className,
    )}
  >
    <div
      className={cn(
        'absolute top-0 left-0',
        isWide
          ? 'h-full w-[calc(100%-var(--u)*0.625)]'
          : 'h-[calc(100%-var(--u)*0.625)] w-full',
      )}
    >
      <div
        className={cn(
          'absolute inset-0',
          isWide
            ? 'right-[calc(var(--u)*0.875)]'
            : 'bottom-[calc(var(--u)*0.875)]',
        )}
      >
        <TraceInspectorRails isWide={isWide} isPassed={false} />
      </div>
      <TraceInspectorEnd
        isWide={isWide}
        isReached={hasArrived}
        timing={timing}
      />
    </div>
    {stops.map(({ spot, ...stop }) => (
      <TraceInspectorSpot key={spot.at} spot={spot} isWide={isWide}>
        <TraceInspectorStop {...stop} />
      </TraceInspectorSpot>
    ))}
    {/* Both measures move together: a share of the track and a fixed part. */}
    <motion.div
      key={run}
      initial={from ? setSpot(from) : false}
      animate={setSpot(train)}
      transition={timing.run}
      className='absolute inset-0'
    >
      <div
        className={cn(
          'absolute top-0 left-0 overflow-hidden',
          isWide
            ? 'h-full w-[calc(var(--at)*1%+var(--off)*var(--u))]'
            : 'h-[calc(var(--at)*1%+var(--off)*var(--u))] w-full',
        )}
      >
        <TraceInspectorRails isWide={isWide} isPassed />
      </div>
      {track.break ? (
        <TraceInspectorSpot spot={track.break.spot} isWide={isWide}>
          <TraceInspectorBreak state={track.break.state} />
        </TraceInspectorSpot>
      ) : null}
      <TraceInspectorTrain
        isWide={isWide}
        isOff={isOff}
        startsOn={from !== null}
        tilt={timing.tilt}
      />
    </motion.div>
  </div>
)

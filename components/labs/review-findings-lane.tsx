import { ReviewFindingsMark } from '@/components/labs/review-findings-mark'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/design/cn'
import { STRIP } from '@/lib/labs/review-findings/constants'
import type { LaneView } from '@/lib/labs/review-findings/types'

type ReviewFindingsLaneProps = {
  lane: LaneView
  offWord: string
  /** How far the team gets, as a share of the week. */
  reach: number
  onChange: (isOn: boolean) => void
}

/** One category: its switch, and right under it what that switch changes. */
export const ReviewFindingsLane = ({
  lane: { name, marks, places, description, isOn, hasSwitch },
  offWord,
  reach,
  onChange,
}: ReviewFindingsLaneProps) => (
  <div className='relative grid grid-cols-[minmax(0,1fr)] items-center border-t pb-1.5 @[40rem]:grid-cols-[13rem_minmax(0,1fr)] @[40rem]:py-1'>
    {hasSwitch ? (
      <Switch label={name} checked={isOn} onCheckedChange={onChange} />
    ) : (
      <p className='flex min-h-9 flex-wrap items-center gap-x-1.5 text-sm font-medium @[40rem]:min-h-11'>
        {name}
        {isOn ? null : <span className='font-normal'>({offWord})</span>}
      </p>
    )}
    <svg
      role='img'
      aria-label={description}
      viewBox={`0 0 ${STRIP.width} ${STRIP.height}`}
      className='w-full'
    >
      <path
        d={`M0 ${STRIP.height / 2}H${STRIP.width}`}
        strokeWidth={1}
        strokeDasharray={isOn ? undefined : '2 4'}
        className='stroke-foreground/25'
      />
      {marks.map(({ at, kind, status, isLast }) => (
        <g
          key={at}
          transform={`translate(${((at - 0.5) / places) * STRIP.width} ${STRIP.height / 2})`}
        >
          <ReviewFindingsMark kind={kind} status={status} isLast={isLast} />
        </g>
      ))}
      {/* Only in the strips, so it never crosses the name of a category. */}
      <path
        d={`M0 0V${STRIP.height}`}
        strokeWidth={1.6}
        className={cn(
          'stroke-foreground transition-[transform,opacity] duration-500 ease-out',
          reach === 1 && 'opacity-0',
        )}
        style={{ transform: `translateX(${reach * STRIP.width}px)` }}
      />
    </svg>
  </div>
)

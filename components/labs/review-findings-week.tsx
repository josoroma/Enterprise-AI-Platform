import type { RefObject } from 'react'

import { ReviewFindingsLane } from '@/components/labs/review-findings-lane'
import { ReviewFindingsLegend } from '@/components/labs/review-findings-legend'
import { ReviewFindingsTiles } from '@/components/labs/review-findings-tiles'
import type { Locale } from '@/lib/i18n/types'
import { LABEL_TURN } from '@/lib/labs/review-findings/constants'
import type { WeekView } from '@/lib/labs/review-findings/types'

type ReviewFindingsWeekProps = WeekView & {
  locale: Locale
  weekRef: RefObject<HTMLDivElement | null>
  onCategoryChange: (id: string, isOn: boolean) => void
}

/**
 * The week, one lane for each category. The shade comes in from the right and
 * covers every lane from the place where the team stops, so a noisy lane is
 * seen taking the others with it. The key goes first, so on a phone the verdict
 * under the lanes is next to their switches.
 */
export const ReviewFindingsWeek = ({
  locale,
  weekRef,
  name,
  tiles,
  days,
  lanes,
  offWord,
  reach,
  reachLabel,
  onCategoryChange,
}: ReviewFindingsWeekProps) => (
  <div
    ref={weekRef}
    role='group'
    aria-label={name}
    tabIndex={-1}
    className='@container grid grid-cols-[minmax(0,1fr)] gap-4 outline-none'
  >
    <ReviewFindingsTiles tiles={tiles} />
    <ReviewFindingsLegend locale={locale} />
    <div className='relative'>
      <div className='pointer-events-none absolute inset-0 overflow-hidden @[40rem]:left-52'>
        <div
          className='size-full bg-muted transition-transform duration-500 ease-out'
          style={{ transform: `translateX(${reach * 100}%)` }}
        />
      </div>
      <ol className='relative grid grid-cols-5 py-1 text-center text-xs font-medium @[40rem]:ml-52 @[40rem]:text-sm'>
        {days.map((day) => (
          <li key={day}>{day}</li>
        ))}
      </ol>
      {lanes.map((lane) => (
        <ReviewFindingsLane
          key={lane.id}
          lane={lane}
          offWord={offWord}
          reach={reach}
          onChange={(isOn) => onCategoryChange(lane.id, isOn)}
        />
      ))}
      <div className='relative border-t pt-1 text-[0.8125rem] leading-snug font-semibold @[40rem]:ml-52 @[40rem]:text-sm'>
        <p
          className='px-2'
          style={
            reach < LABEL_TURN
              ? { marginLeft: `${reach * 100}%` }
              : { marginRight: `${(1 - reach) * 100}%`, textAlign: 'right' }
          }
        >
          {reachLabel}
        </p>
      </div>
    </div>
  </div>
)

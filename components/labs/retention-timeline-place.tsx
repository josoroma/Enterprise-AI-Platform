import type { Transition } from 'motion/react'

import { LabPicker } from '@/components/labs/lab-picker'
import { RetentionTimelineKey } from '@/components/labs/retention-timeline-key'
import { RetentionTimelineMap } from '@/components/labs/retention-timeline-map'
import { RetentionTimelineRules } from '@/components/labs/retention-timeline-rules'
import type { Locale } from '@/lib/i18n/types'
import { RETENTION_TIMELINE_TEXT as TEXT } from '@/lib/labs/retention-timeline/constants'
import type { PlaceView } from '@/lib/labs/retention-timeline/types'

type RetentionTimelinePlaceProps = {
  locale: Locale
  id: string
  place: PlaceView
  transition: Transition
}

/** The map goes between its two questions: where data is kept and used. */
export const RetentionTimelinePlace = ({
  locale,
  id,
  place: { rules, area, picture, description, places, routes },
  transition,
}: RetentionTimelinePlaceProps) => (
  <div
    role='group'
    aria-labelledby={`${id}-where`}
    className='grid grid-cols-[minmax(0,1fr)] gap-3 border-t pt-5'
  >
    <div className='grid grid-cols-[minmax(0,1fr)] gap-2 px-2 sm:px-0'>
      <h4 id={`${id}-where`} className='font-semibold text-balance'>
        {TEXT.where[locale]}
      </h4>
      <RetentionTimelineRules locale={locale} id={id} rules={rules} />
    </div>
    <div className='grid grid-cols-[minmax(0,1fr)] items-start gap-4 @[38rem]/lab:grid-cols-2 @[45rem]/lab:grid-cols-[12.5rem_minmax(0,1fr)_12.5rem]'>
      <div className='px-2 sm:px-0'>
        <LabPicker {...places} locale={locale} label={TEXT.places[locale]} />
      </div>
      <div className='mx-auto w-full max-w-sm @[19rem]/lab:px-2 @[38rem]/lab:order-first @[38rem]/lab:col-span-2 @[38rem]/lab:px-0 @[45rem]/lab:order-none @[45rem]/lab:col-span-1'>
        <RetentionTimelineMap
          area={area}
          picture={picture}
          description={description}
          transition={transition}
        />
        <RetentionTimelineKey locale={locale} />
      </div>
      <div className='px-2 sm:px-0'>
        <LabPicker {...routes} locale={locale} label={TEXT.routes[locale]} />
      </div>
    </div>
  </div>
)

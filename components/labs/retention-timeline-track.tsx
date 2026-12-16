import type { Transition } from 'motion/react'
import type { PointerEvent } from 'react'

import { RetentionTimelineBand } from '@/components/labs/retention-timeline-band'
import { RetentionTimelineRules } from '@/components/labs/retention-timeline-rules'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import type { Locale } from '@/lib/i18n/types'
import { RETENTION_TIMELINE_TEXT as TEXT } from '@/lib/labs/retention-timeline/constants'
import type { TrackView } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineTrackProps = {
  locale: Locale
  id: string
  track: TrackView
  transition: Transition
  onDragStart: (event: PointerEvent) => void
  onDragEnd: () => void
}

/** One kind of data: what the rules ask, its band of time and its dates. */
export const RetentionTimelineTrack = ({
  locale,
  id,
  track: { name, glyph, rules, narrow, wide, description, ...controls },
  transition,
  onDragStart,
  onDragEnd,
}: RetentionTimelineTrackProps) => {
  const { archive, remove, record } = controls
  const key = `${id}-${controls.id}`
  return (
    <div
      role='group'
      aria-labelledby={`${key}-name`}
      className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-3 border-t pt-5 first:border-t-0 first:pt-0 @[38rem]/lab:grid-cols-[15rem_minmax(0,1fr)] @2xl/lab:grid-cols-[16rem_minmax(0,1fr)]'
    >
      <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-2 px-2 sm:px-0'>
        <h4 id={`${key}-name`} className='font-semibold text-balance'>
          {name}
        </h4>
        <RetentionTimelineRules locale={locale} id={id} rules={rules} />
      </div>
      <div className='mx-auto w-full max-w-sm @[19rem]/lab:px-2 @[38rem]/lab:px-0 @2xl/lab:max-w-none'>
        <div role='img' aria-label={description}>
          <RetentionTimelineBand
            locale={locale}
            id={`${key}-narrow`}
            picture={narrow}
            glyph={glyph}
            transition={transition}
            className='text-[14.8px] @[19rem]/lab:text-[13px] @2xl/lab:hidden'
          />
          <RetentionTimelineBand
            locale={locale}
            id={`${key}-wide`}
            picture={wide}
            glyph={glyph}
            transition={transition}
            className='hidden text-[13.5px] @2xl/lab:block'
          />
        </div>
        {record ? (
          <div className='px-2 pt-2 @[19rem]/lab:px-0'>
            <Switch {...record} />
          </div>
        ) : null}
        {/* As far from each side as INSETS say, so a thumb is under its date. */}
        <div
          className='mx-[calc(4%-0.75rem)] grid gap-1 pt-2 @2xl/lab:mx-[calc(2.5%-0.75rem)]'
          onPointerDownCapture={onDragStart}
          onPointerUpCapture={onDragEnd}
          onPointerCancelCapture={onDragEnd}
          onLostPointerCaptureCapture={onDragEnd}
          onKeyDownCapture={onDragEnd}
        >
          {archive ? (
            <Slider
              {...archive}
              label={TEXT.archiveAfter[locale]}
              min={0}
              locale={locale}
            />
          ) : null}
          {remove ? (
            <Slider
              {...remove}
              label={TEXT.deleteAfter[locale]}
              min={0}
              locale={locale}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}

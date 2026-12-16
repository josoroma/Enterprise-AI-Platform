'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { RetentionTimelineLegend } from '@/components/labs/retention-timeline-legend'
import { RetentionTimelinePlace } from '@/components/labs/retention-timeline-place'
import { RetentionTimelineTrack } from '@/components/labs/retention-timeline-track'
import { Button } from '@/components/ui/button'
import { useRetentionTimelineLab } from '@/hooks/use-retention-timeline-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import { RETENTION_TIMELINE_TEXT as TEXT } from '@/lib/labs/retention-timeline/constants'
import type { LabProps } from '@/lib/labs/types'

export const RetentionTimelineLab = ({
  spec,
  locale,
}: LabProps<'retention-timeline'>) => {
  const { id, tracks, place, goal, reading, isAtStart, ...lab } =
    useRetentionTimelineLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={TEXT.title[locale]}
      task={TEXT.task[locale]}
      reading={reading}
      simulated={TEXT.simulated[locale]}
      controls={
        <div className='flex flex-wrap items-center justify-between gap-x-8 gap-y-4'>
          <LabGoal {...goal} locale={locale} />
          <Button
            variant='outline'
            disabled={isAtStart}
            focusableWhenDisabled
            onClick={lab.onRestart}
          >
            {LAB_TEXT.restart[locale]}
          </Button>
        </div>
      }
    >
      {/* Each kind of data has its rules, its drawing and its controls
          together, so a phone shows a control and what it changes. */}
      <div className='@container/lab grid grid-cols-[minmax(0,1fr)] gap-6'>
        <RetentionTimelineLegend locale={locale} />
        {tracks.map((track) => (
          <RetentionTimelineTrack
            key={track.id}
            locale={locale}
            id={id}
            track={track}
            transition={lab.slide}
            onDragStart={lab.onDragStart}
            onDragEnd={lab.onDragEnd}
          />
        ))}
        <RetentionTimelinePlace
          locale={locale}
          id={id}
          place={place}
          transition={lab.draw}
        />
      </div>
    </LabFrame>
  )
}

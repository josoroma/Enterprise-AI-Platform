'use client'

import { EmbeddingMapDrawing } from '@/components/labs/embedding-map-drawing'
import { EmbeddingMapResults } from '@/components/labs/embedding-map-results'
import { EmbeddingMapTip } from '@/components/labs/embedding-map-tip'
import { EmbeddingMapTopics } from '@/components/labs/embedding-map-topics'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabPicker } from '@/components/labs/lab-picker'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider } from '@/components/ui/slider'
import { useEmbeddingMapLab } from '@/hooks/use-embedding-map-lab'
import { cn } from '@/lib/design/cn'
import { formatPercent } from '@/lib/format/utils'
import { pick } from '@/lib/i18n/utils'
import {
  EMBEDDING_MAP_TEXT,
  MAP_QUESTIONS,
  MIN_LENGTH,
} from '@/lib/labs/embedding-map/constants'
import { formatBearing } from '@/lib/labs/embedding-map/utils'
import type { LabProps } from '@/lib/labs/types'

export const EmbeddingMapLab = ({
  spec,
  locale,
}: LabProps<'embedding-map'>) => {
  const {
    view,
    mode,
    arrow,
    drawn,
    questionId,
    isSolved,
    hintId,
    attachPlane,
    onQuestionChange,
    onModeChange,
    onBearingChange,
    onLengthChange,
    onPlaneClick,
    onTipPointerDown,
    onTipKeyDown,
  } = useEmbeddingMapLab(spec.neighbors, locale)
  const isMeaning = mode === 'meaning'
  const bearing = formatBearing(arrow.bearing)
  const length = formatPercent(arrow.length)
  return (
    <LabFrame
      locale={locale}
      title={pick(EMBEDDING_MAP_TEXT.title, locale)}
      task={pick(EMBEDDING_MAP_TEXT.task, locale)}
      reading={view.reading}
      simulated={pick(EMBEDDING_MAP_TEXT.simulated, locale)}
      controls={
        isMeaning ? (
          <div className='@container grid gap-5'>
            <div className='grid gap-x-8 gap-y-3 @xl:grid-cols-2'>
              <Slider
                label={pick(EMBEDDING_MAP_TEXT.direction, locale)}
                display={bearing}
                value={Math.round(arrow.bearing) % 360}
                min={0}
                max={359}
                locale={locale}
                onValueChange={onBearingChange}
              />
              <Slider
                label={pick(EMBEDDING_MAP_TEXT.length, locale)}
                display={length}
                value={Math.round(arrow.length * 100)}
                min={MIN_LENGTH * 100}
                max={100}
                locale={locale}
                onValueChange={(percent) => onLengthChange(percent / 100)}
              />
            </div>
            <LabGoal locale={locale} reached={isSolved} text={view.goal} />
          </div>
        ) : null
      }
    >
      <div className='@container'>
        {/* On a phone the questions follow the map, so a tap and what it does
            share the screen. Wide screens move the results up beside the map. */}
        <div className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 @2xl:grid-cols-[minmax(0,26rem)_minmax(15rem,1fr)]'>
          <div className='mx-auto w-full max-w-[26rem]'>
            <div
              ref={attachPlane}
              onClick={onPlaneClick}
              className={cn(
                '@container relative',
                isMeaning && 'cursor-pointer',
              )}
            >
              <EmbeddingMapDrawing arrow={drawn} view={view} />
              {isMeaning ? (
                <EmbeddingMapTip
                  locale={locale}
                  arrow={arrow}
                  drawn={drawn}
                  hintId={hintId}
                  onPointerDown={onTipPointerDown}
                  onKeyDown={onTipKeyDown}
                />
              ) : null}
            </div>
            <p
              id={hintId}
              className='pt-3 text-center text-sm leading-snug text-balance text-muted-foreground'
            >
              {view.hint}
            </p>
          </div>
          <div className='grid grid-cols-[minmax(0,1fr)] gap-5 px-2 @2xl:col-span-2 @2xl:row-start-2 @2xl:px-0'>
            <LabPicker
              locale={locale}
              label={pick(EMBEDDING_MAP_TEXT.questions, locale)}
              options={MAP_QUESTIONS.map(({ id, text }) => ({
                id,
                text: pick(text, locale),
              }))}
              value={questionId}
              onValueChange={onQuestionChange}
            />
            <SegmentedControl
              label={pick(EMBEDDING_MAP_TEXT.mode, locale)}
              value={mode}
              options={[
                {
                  value: 'meaning',
                  label: pick(EMBEDDING_MAP_TEXT.meaning, locale),
                },
                {
                  value: 'words',
                  label: pick(EMBEDDING_MAP_TEXT.words, locale),
                },
              ]}
              onValueChange={onModeChange}
            />
          </div>
          <div className='px-2 @2xl:col-start-2 @2xl:row-start-1 @2xl:px-0'>
            <EmbeddingMapResults
              locale={locale}
              results={view.results}
              size={spec.neighbors}
            />
          </div>
        </div>
        <div className='px-2 pt-4 @2xl:px-0'>
          <EmbeddingMapTopics
            title={view.topicsTitle}
            measure={view.measure}
            topics={view.topics}
          />
        </div>
      </div>
    </LabFrame>
  )
}

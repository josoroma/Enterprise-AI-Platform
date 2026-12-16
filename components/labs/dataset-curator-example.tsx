import type { Transition } from 'motion/react'

import { DatasetCuratorBadge } from '@/components/labs/dataset-curator-badge'
import { DatasetCuratorExchange } from '@/components/labs/dataset-curator-exchange'
import { DatasetCuratorPlace } from '@/components/labs/dataset-curator-place'
import { DatasetCuratorShape } from '@/components/labs/dataset-curator-shape'
import { ArrowLeftIcon } from '@/components/ui/arrow-left-icon'
import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import {
  DATASET_CURATOR_TEXT,
  OPEN_LOOKS,
} from '@/lib/labs/dataset-curator/constants'
import type {
  Action,
  ExampleSize,
  ExampleView,
} from '@/lib/labs/dataset-curator/types'

type DatasetCuratorExampleProps = {
  locale: Locale
  example: ExampleView
  /** Every example, to keep the same height for all of them. */
  sizes: ExampleSize[]
  transition: Transition
  onActionChange: (action: Action) => void
  onPrevious: (() => void) | null
  onNext: (() => void) | null
}

/** The open example, what the reader does with it and, then, why. */
export const DatasetCuratorExample = ({
  locale,
  example: {
    number,
    shape,
    status,
    place,
    topic,
    question,
    answer,
    action,
    options,
    why,
  },
  sizes,
  transition,
  onActionChange,
  onPrevious,
  onNext,
}: DatasetCuratorExampleProps) => (
  <div className='@container'>
    <div className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-2.5 @xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]'>
      <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-2.5 @xl:gap-3'>
        <div className='flex flex-wrap items-center gap-x-2.5 gap-y-2'>
          <svg
            aria-hidden
            viewBox='-25 -25 50 50'
            className='-m-1 size-12 shrink-0'
          >
            <DatasetCuratorShape
              shape={shape}
              radius={20}
              transition={transition}
              className={cn('stroke-[1.5]', OPEN_LOOKS[status].shape)}
            />
            <text
              y={5.5}
              textAnchor='middle'
              fontSize={16}
              className={cn(
                'font-mono font-semibold',
                OPEN_LOOKS[status].number,
              )}
            >
              {number}
            </text>
            <DatasetCuratorBadge status={status} x={15.5} y={-15.5} />
          </svg>
          <div className='grid min-w-0 flex-1 basis-24 grid-cols-[minmax(0,1fr)] items-center'>
            <DatasetCuratorPlace place={place} topic={topic} />
            {sizes.map((size) => (
              <DatasetCuratorPlace
                key={size.id}
                isHidden
                place={size.place}
                topic={size.topic}
              />
            ))}
          </div>
          <div className='ml-auto flex gap-2'>
            <Button
              variant='outline'
              size='icon'
              aria-label={DATASET_CURATOR_TEXT.previous[locale]}
              disabled={!onPrevious}
              focusableWhenDisabled
              onClick={() => onPrevious?.()}
            >
              <ArrowLeftIcon className='size-5' />
            </Button>
            <Button
              variant='outline'
              size='icon'
              aria-label={DATASET_CURATOR_TEXT.next[locale]}
              disabled={!onNext}
              focusableWhenDisabled
              onClick={() => onNext?.()}
            >
              <ArrowRightIcon className='size-5' />
            </Button>
          </div>
        </div>
        <div className='grid grid-cols-[minmax(0,1fr)] border-l-2 border-foreground/50 pl-4'>
          <div aria-live='polite' className='[grid-area:1/1]'>
            <DatasetCuratorExchange
              locale={locale}
              question={question}
              answer={answer}
              isRemoved={status === 'removed'}
            />
          </div>
          {sizes.map((size) => (
            <div
              key={size.id}
              aria-hidden
              className='invisible [grid-area:1/1]'
            >
              <DatasetCuratorExchange
                locale={locale}
                question={size.question}
                answer={size.answer}
              />
            </div>
          ))}
        </div>
      </div>
      <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-2'>
        <p className='font-medium @xl:flex @xl:min-h-11 @xl:items-center'>
          {DATASET_CURATOR_TEXT.ask[locale]}
        </p>
        {/* Nothing is chosen at first, so a contrast theme needs the outline. */}
        <div className='rounded-3xl outline-1 outline-transparent sm:w-fit'>
          <SegmentedControl
            isBar
            label={DATASET_CURATOR_TEXT.ask[locale]}
            value={action}
            options={options}
            onValueChange={(next) => {
              if (next !== '') onActionChange(next)
            }}
          />
        </div>
        <div className='grid grid-cols-[minmax(0,1fr)] text-sm leading-snug text-pretty @xl:text-[0.9375rem]'>
          <p className={cn('[grid-area:1/1]', !why && 'text-muted-foreground')}>
            {why ?? DATASET_CURATOR_TEXT.later[locale]}
          </p>
          {sizes.map((size) => (
            <p key={size.id} aria-hidden className='invisible [grid-area:1/1]'>
              {size.why}
            </p>
          ))}
        </div>
      </div>
    </div>
  </div>
)

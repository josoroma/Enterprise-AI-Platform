'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabPicker } from '@/components/labs/lab-picker'
import { ToolCheckpointPicture } from '@/components/labs/tool-checkpoint-picture'
import { ToolCheckpointRecord } from '@/components/labs/tool-checkpoint-record'
import { ToolCheckpointVerdict } from '@/components/labs/tool-checkpoint-verdict'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useToolCheckpointLab } from '@/hooks/use-tool-checkpoint-lab'
import { formatNumber, quote } from '@/lib/format/utils'
import { fillText } from '@/lib/i18n/utils'
import {
  BATCH,
  FRAMES,
  MESSAGES,
  PLACES,
  TOOL_CHECKPOINT_TEXT,
} from '@/lib/labs/tool-checkpoint/constants'
import type { LabProps } from '@/lib/labs/types'

export const ToolCheckpointLab = ({
  spec,
  locale,
}: LabProps<'tool-checkpoint'>) => {
  const {
    rules,
    rule,
    place,
    message,
    messages,
    drawing: { scene, dots, still },
    batch,
    verdict,
    example,
    record,
    goal,
    onRuleChange,
    onPlaceChange,
    onMessageChange,
    onAnother,
  } = useToolCheckpointLab({ spec, locale })
  const picture = { locale, scene, still, onPlace: onPlaceChange }
  const [only] = rules
  return (
    <LabFrame
      locale={locale}
      title={TOOL_CHECKPOINT_TEXT.title[locale]}
      task={TOOL_CHECKPOINT_TEXT.task[locale]}
      question={
        <>
          <p className='max-w-[68ch] leading-relaxed text-pretty'>
            {spec.story[locale]}
          </p>
          {rules.length > 1 ? (
            <CaseStepper
              locale={locale}
              label={TOOL_CHECKPOINT_TEXT.rule[locale]}
              cases={rules}
              value={rule}
              onValueChange={onRuleChange}
            />
          ) : (
            <p className='max-w-[68ch] leading-relaxed text-pretty'>
              <span className='block text-sm font-medium'>
                {TOOL_CHECKPOINT_TEXT.rule[locale]}
              </span>
              {only?.text}
            </p>
          )}
          <div className='grid gap-2'>
            <span aria-hidden className='text-sm font-medium'>
              {TOOL_CHECKPOINT_TEXT.where[locale]}
            </span>
            <SegmentedControl
              isBar
              label={TOOL_CHECKPOINT_TEXT.where[locale]}
              value={place}
              options={PLACES.map((value) => ({
                value,
                label: TOOL_CHECKPOINT_TEXT[value][locale],
              }))}
              onValueChange={onPlaceChange}
            />
          </div>
        </>
      }
      reading={
        <>
          {/* It is under the drawing too, and a reading is what gets announced. */}
          <span className='sr-only'>
            {batch}. {verdict.result} {verdict.why}{' '}
          </span>
          {example}
        </>
      }
      simulated={TOOL_CHECKPOINT_TEXT.simulated[locale]}
      controls={
        <div className='@container'>
          <div className='grid grid-cols-[minmax(0,1fr)] gap-5 @2xl:grid-cols-2 @2xl:gap-10'>
            <LabGoal {...goal} locale={locale} />
            <ToolCheckpointRecord {...record} locale={locale} />
          </div>
        </div>
      }
    >
      <div className='@container grid grid-cols-[minmax(0,1fr)] gap-4'>
        <ToolCheckpointPicture
          {...picture}
          frame={FRAMES.narrow}
          dots={dots.narrow}
          className='mx-auto max-w-sm @[38rem]:hidden'
        />
        <ToolCheckpointPicture
          {...picture}
          frame={FRAMES.wide}
          dots={dots.wide}
          className='hidden @[38rem]:block'
        />
        <div className='grid grid-cols-[minmax(0,1fr)] gap-4 px-2 sm:px-0'>
          {message && messages ? (
            <LabPicker
              locale={locale}
              label={TOOL_CHECKPOINT_TEXT.message[locale]}
              options={MESSAGES.map((id) => ({
                id,
                text: quote(messages[id][locale], locale),
              }))}
              value={message}
              onValueChange={(id) => {
                const next = MESSAGES.find((each) => each === id)
                if (next) onMessageChange(next)
              }}
            />
          ) : null}
          <div className='flex flex-col items-start gap-x-8 gap-y-3 @[38rem]:flex-row-reverse'>
            <Button variant='outline' onClick={onAnother}>
              {fillText(TOOL_CHECKPOINT_TEXT.another[locale], {
                total: formatNumber(BATCH, locale),
              })}
            </Button>
            <ToolCheckpointVerdict {...verdict} />
          </div>
        </div>
      </div>
    </LabFrame>
  )
}

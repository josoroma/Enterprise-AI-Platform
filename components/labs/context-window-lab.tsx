'use client'

import { ContextWindowDrawing } from '@/components/labs/context-window-drawing'
import { ContextWindowFacts } from '@/components/labs/context-window-facts'
import { ContextWindowKey } from '@/components/labs/context-window-key'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabStepper } from '@/components/labs/lab-stepper'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Switch } from '@/components/ui/switch'
import { useContextWindowLab } from '@/hooks/use-context-window-lab'
import { cn } from '@/lib/design/cn'
import { pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { CONTEXT_WINDOW_TEXT } from '@/lib/labs/context-window/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * The turns move the drawing above them, and the strategies change the facts
 * above them, so on a phone each control is beside what it changes.
 */
export const ContextWindowLab = ({
  spec,
  locale,
}: LabProps<'context-window'>) => {
  const { canMove, transition, history, ...view } = useContextWindowLab({
    spec,
    locale,
  })
  const say = CONTEXT_WINDOW_TEXT
  return (
    <LabFrame
      locale={locale}
      title={pick(say.title, locale)}
      task={pick(say.task, locale)}
      question={
        <p className='max-w-[62ch] leading-relaxed text-pretty'>
          {pick(spec.story, locale)}
        </p>
      }
      reading={view.reading}
      simulated={view.simulated}
      controls={
        <>
          <LabGoal {...view.goal} locale={locale} />
          <Button
            variant='outline'
            disabled={view.isAtStart}
            focusableWhenDisabled
            className='justify-self-start'
            onClick={view.onRestart}
          >
            {pick(LAB_TEXT.restart, locale)}
          </Button>
        </>
      }
    >
      <div className='@container'>
        <div className='grid grid-cols-[minmax(0,1fr)] gap-4 @[40rem]:gap-6'>
          <div className='grid grid-cols-[minmax(0,1fr)] gap-2 px-2 sm:px-0'>
            {/* Every turn takes its place, so the drawing stays where it is. */}
            <div className='grid grid-cols-[minmax(0,1fr)] text-sm leading-6 @[40rem]:text-base'>
              {view.turns.map(({ id, title, text, isShown }) => (
                <p
                  key={id}
                  className={cn(
                    'col-start-1 row-start-1 text-pretty',
                    !isShown && 'invisible',
                  )}
                >
                  <strong className='font-semibold'>{title}.</strong> {text}
                </p>
              ))}
            </div>
            <p className='grid justify-between gap-x-3 text-sm @[19rem]:flex'>
              <span
                className={cn(view.isOver && 'font-semibold text-destructive')}
              >
                {pick(view.isOver ? say.rejected : say.receives, locale)}
              </span>
              <span
                className={cn(
                  'font-mono font-medium tabular-nums',
                  view.isOver && 'text-destructive',
                )}
              >
                {view.size}
              </span>
            </p>
          </div>
          <div role='img' aria-label={view.picture}>
            <ContextWindowDrawing
              drawing={view.narrow}
              canMove={canMove}
              transition={transition}
              className='mx-auto max-w-md @[40rem]:hidden'
            />
            <ContextWindowDrawing
              drawing={view.wide}
              canMove={canMove}
              transition={transition}
              className='hidden @[40rem]:block'
            />
          </div>
          <div className='grid grid-cols-[minmax(0,1fr)] gap-4 px-2 sm:px-0 @[40rem]:gap-6'>
            <ContextWindowKey label={pick(say.key, locale)} items={view.key} />
            <div className='grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 @[40rem]:grid-cols-2 @[40rem]:grid-rows-[auto_1fr]'>
              <LabStepper
                {...view.stepper}
                locale={locale}
                label={pick(say.turn, locale)}
                min={1}
                back={pick(say.previous, locale)}
                forward={pick(say.next, locale)}
              />
              <div className='@[40rem]:col-start-2 @[40rem]:row-span-2 @[40rem]:row-start-1'>
                <ContextWindowFacts
                  title={pick(say.knows, locale)}
                  facts={view.facts}
                />
              </div>
              <div className='grid content-start gap-2'>
                {view.switches.map(({ id, label, checked }) => (
                  <Switch
                    key={id}
                    label={label}
                    checked={checked}
                    onCheckedChange={(next) => view.onSwitch(id, next)}
                  />
                ))}
                {history ? (
                  <div className='mt-1 grid gap-2'>
                    <SegmentedControl
                      label={pick(say.history, locale)}
                      value={history.value}
                      options={history.options}
                      onValueChange={history.onValueChange}
                    />
                    <p className='min-h-10 text-sm text-pretty text-muted-foreground'>
                      {history.text}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  )
}

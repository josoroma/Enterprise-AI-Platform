'use client'

import { AgentLoopRecord } from '@/components/labs/agent-loop-record'
import { AgentLoopSeen } from '@/components/labs/agent-loop-seen'
import { AgentLoopSettings } from '@/components/labs/agent-loop-settings'
import { AgentLoopTrack } from '@/components/labs/agent-loop-track'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabStepper } from '@/components/labs/lab-stepper'
import { Button } from '@/components/ui/button'
import { useAgentLoopLab } from '@/hooks/use-agent-loop-lab'
import { cn } from '@/lib/design/cn'
import { AGENT_LOOP_TEXT, TRACKS } from '@/lib/labs/agent-loop/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * On a phone the settings give way to the run once it starts, so the loop stays
 * on screen with whatever the reader is handling. A wide lab has room for both.
 */
export const AgentLoopLab = ({ spec, locale }: LabProps<'agent-loop'>) => {
  const {
    runner,
    isStarted,
    drawing,
    laps,
    ending,
    story,
    cost,
    stepper,
    controls,
    seen,
    reading,
    goal,
    onStart,
    onAnswer,
    onStop,
    onToolChange,
    onLapsChange,
    onSpendChange,
  } = useAgentLoopLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={AGENT_LOOP_TEXT.title[locale]}
      task={AGENT_LOOP_TEXT.task[locale]}
      question={
        <p className='leading-relaxed text-pretty'>
          <span className='block text-sm font-medium'>
            {AGENT_LOOP_TEXT.objective[locale]}
          </span>
          {spec.goal[locale]}.
        </p>
      }
      reading={
        <>
          {/* The record shows it, and a reading is what gets announced. */}
          {story ? <span className='sr-only'>{story} </span> : null}
          {reading}
        </>
      }
      simulated={AGENT_LOOP_TEXT.simulated[locale]}
      controls={
        <>
          <LabGoal {...goal} locale={locale} />
          <AgentLoopSeen {...seen} locale={locale} />
        </>
      }
    >
      <div className='@container'>
        <div className='grid grid-cols-[minmax(0,1fr)] gap-4 @[40rem]:gap-6'>
          <AgentLoopTrack
            track={TRACKS.narrow}
            drawing={drawing}
            locale={locale}
            className='mx-auto max-w-md @[40rem]:hidden'
          />
          <AgentLoopTrack
            track={TRACKS.wide}
            drawing={drawing}
            locale={locale}
            className='hidden @[40rem]:block'
          />
          <div className='grid grid-cols-[minmax(0,1fr)] gap-4 px-2 sm:px-0 @[40rem]:grid-cols-[minmax(0,1fr)_19rem] @[40rem]:gap-8'>
            <div className='flex flex-col gap-4'>
              <div ref={runner} className='grid items-end @[40rem]:min-h-17'>
                {isStarted ? (
                  <LabStepper
                    {...stepper}
                    locale={locale}
                    label={AGENT_LOOP_TEXT.lap[locale]}
                    min={1}
                    back={AGENT_LOOP_TEXT.previous[locale]}
                    forward={AGENT_LOOP_TEXT.next[locale]}
                  />
                ) : (
                  <Button
                    size='lg'
                    className='justify-self-start'
                    onClick={onStart}
                  >
                    {AGENT_LOOP_TEXT.start[locale]}
                  </Button>
                )}
              </div>
              {isStarted ? (
                <>
                  <AgentLoopRecord
                    locale={locale}
                    laps={laps}
                    ending={ending}
                    cost={cost}
                    onAnswer={onAnswer}
                    onStart={onStart}
                  />
                  <Button
                    // The same limits end the same way, so this comes next.
                    variant={ending ? 'secondary' : 'outline'}
                    size='compact'
                    className='self-start @[14rem]:px-5 @[40rem]:hidden'
                    onClick={onStop}
                  >
                    {AGENT_LOOP_TEXT.change[locale]}
                  </Button>
                </>
              ) : (
                <p className='hidden grow items-center justify-center rounded-2xl border border-dashed border-foreground/50 p-6 text-center text-sm text-muted-foreground @[40rem]:flex'>
                  {AGENT_LOOP_TEXT.noRecord[locale]}
                </p>
              )}
            </div>
            <div className={cn(isStarted && 'hidden @[40rem]:block')}>
              <AgentLoopSettings
                locale={locale}
                controls={controls}
                onLapsChange={onLapsChange}
                onSpendChange={onSpendChange}
                onToolChange={onToolChange}
              />
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  )
}

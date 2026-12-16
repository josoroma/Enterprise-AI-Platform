'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { MessageLoopChoices } from '@/components/labs/message-loop-choices'
import { MessageLoopDrawing } from '@/components/labs/message-loop-drawing'
import { MessageLoopReading } from '@/components/labs/message-loop-reading'
import { Button } from '@/components/ui/button'
import { useMessageLoopLab } from '@/hooks/use-message-loop-lab'
import { pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { MESSAGE_LOOP_TEXT } from '@/lib/labs/message-loop/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * The reader is the program. The buttons stay right below the drawing, and the
 * reason right below the buttons, so a phone shows the three together. The task
 * at the top says the goal, which takes its place once it is met.
 */
export const MessageLoopLab = ({ spec, locale }: LabProps<'message-loop'>) => {
  const {
    handles,
    picture,
    hasMoved,
    pace,
    moves,
    reading,
    isDone,
    onMove,
    onRestart,
  } = useMessageLoopLab({ spec, locale })
  const { scenes } = picture
  const shared = { picture, locale, hasMoved, pace }
  return (
    <LabFrame
      locale={locale}
      title={pick(MESSAGE_LOOP_TEXT.title, locale)}
      task={pick(MESSAGE_LOOP_TEXT.task, locale)}
      reading={<MessageLoopReading reading={reading} locale={locale} />}
      simulated={pick(MESSAGE_LOOP_TEXT.simulated, locale)}
      controls={
        <LabGoal
          reached={isDone}
          text={pick(isDone ? spec.finding : MESSAGE_LOOP_TEXT.goal, locale)}
          locale={locale}
        />
      }
    >
      <div className='@container grid grid-cols-[minmax(0,1fr)] gap-4'>
        <MessageLoopDrawing
          {...shared}
          scene={scenes.small}
          className='@[19rem]:hidden'
        />
        <MessageLoopDrawing
          {...shared}
          scene={scenes.narrow}
          className='mx-auto hidden max-w-md @[19rem]:block @[40rem]:hidden'
        />
        <MessageLoopDrawing
          {...shared}
          scene={scenes.wide}
          className='hidden @[40rem]:block'
        />
        <div ref={handles} className='px-2 sm:px-0'>
          {isDone ? (
            <Button variant='outline' onClick={onRestart}>
              {pick(LAB_TEXT.restart, locale)}
            </Button>
          ) : (
            <MessageLoopChoices moves={moves} locale={locale} onMove={onMove} />
          )}
        </div>
      </div>
    </LabFrame>
  )
}

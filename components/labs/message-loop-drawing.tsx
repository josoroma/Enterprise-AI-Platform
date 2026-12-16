import type { Transition } from 'motion/react'

import { MessageLoopHeads } from '@/components/labs/message-loop-heads'
import { MessageLoopList } from '@/components/labs/message-loop-list'
import { MessageLoopResponse } from '@/components/labs/message-loop-response'
import { MessageLoopScreen } from '@/components/labs/message-loop-screen'
import { MessageLoopSlot } from '@/components/labs/message-loop-slot'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import type { LoopPicture, Pace, Scene } from '@/lib/labs/message-loop/types'

type MessageLoopDrawingProps = {
  scene: Scene
  picture: LoopPicture
  locale: Locale
  hasMoved: boolean
  pace: (name: Pace) => Transition
  className?: string
}

/**
 * The program on the left, Claude on the right and the list of messages that
 * grows between them. Below it, the response that waits for the reader.
 */
export const MessageLoopDrawing = ({
  scene,
  picture: { slot, screen, count, description, turn },
  locale,
  hasMoved,
  pace,
  className,
}: MessageLoopDrawingProps) => (
  <svg
    role='img'
    aria-label={description}
    viewBox={`0 0 ${scene.sheet.width} ${scene.height}`}
    className={cn('w-full overflow-visible', className)}
  >
    <MessageLoopHeads
      sheet={scene.sheet}
      count={count}
      locale={locale}
      rounds={hasMoved ? scene.rounds.length : 0}
      pace={pace}
    />
    <MessageLoopList scene={scene} hasMoved={hasMoved} pace={pace} />
    <MessageLoopResponse
      key={scene.response.step}
      scene={scene}
      tone={slot.tone}
      hasMoved={hasMoved}
      pace={pace}
    />
    <MessageLoopSlot
      key={`slot ${turn}`}
      scene={scene}
      slot={slot}
      hasMoved={hasMoved}
      pace={pace}
    />
    <MessageLoopScreen
      key={`screen ${turn}`}
      scene={scene}
      tone={screen.tone}
      locale={locale}
      pace={pace}
    />
  </svg>
)

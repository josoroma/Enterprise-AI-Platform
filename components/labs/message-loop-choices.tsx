import { Button } from '@/components/ui/button'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { MESSAGE_LOOP_TEXT } from '@/lib/labs/message-loop/constants'
import type { Move, MoveView } from '@/lib/labs/message-loop/types'

type MessageLoopChoicesProps = {
  moves: readonly MoveView[]
  locale: Locale
  onMove: (move: Move) => void
}

/** What the program can do. A mistake keeps its cross and can be tried again. */
export const MessageLoopChoices = ({
  moves,
  locale,
  onMove,
}: MessageLoopChoicesProps) => {
  const label = pick(MESSAGE_LOOP_TEXT.moves, locale)
  return (
    <div role='group' aria-label={label} className='grid gap-2'>
      <p aria-hidden className='hidden text-sm font-medium @[40rem]:block'>
        {label}
      </p>
      <div className='grid gap-2 @[40rem]:grid-cols-3'>
        {moves.map(({ move, label: name, isTried }, index) => (
          <Button
            // The third one changes with each response and stays in its place.
            key={index}
            variant='outline'
            className='min-h-12 justify-start! rounded-2xl! border-foreground/40! px-4! text-left leading-snug'
            // The second click of a double click would answer the next response.
            onClick={({ detail }) => {
              if (detail < 2) onMove(move)
            }}
          >
            {isTried ? (
              <CrossIcon className='-ml-1 size-5 shrink-0 text-destructive' />
            ) : null}
            <span>
              {name}
              {isTried ? (
                <span className='sr-only'>
                  {' '}
                  ({pick(MESSAGE_LOOP_TEXT.tried, locale)})
                </span>
              ) : null}
            </span>
          </Button>
        ))}
      </div>
    </div>
  )
}

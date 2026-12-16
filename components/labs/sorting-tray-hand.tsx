import type { PointerEvent } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { SORTING_TRAY_TEXT } from '@/lib/labs/sorting-tray/constants'
import type { HandView } from '@/lib/labs/sorting-tray/types'

type SortingTrayHandProps = {
  locale: Locale
  /** Null once every card is in its place. */
  hand: HandView | null
  /** Every card's text, to keep the same height for all of them. */
  texts: readonly string[]
  isDragged: boolean
  attach: (card: HTMLElement | null) => void
  onPointerDown: (event: PointerEvent<HTMLElement>) => void
  onLater: () => void
}

/** The line of cards: the one in hand, with the edges of the rest under it. */
export const SortingTrayHand = ({
  locale,
  hand,
  texts,
  isDragged,
  attach,
  onPointerDown,
  onLater,
}: SortingTrayHandProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-2'>
    {hand ? (
      <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-1'>
        <p aria-hidden className='text-sm font-medium'>
          {hand.count}
        </p>
        <Button
          variant='outline'
          disabled={hand.isLast}
          focusableWhenDisabled
          onClick={onLater}
        >
          {SORTING_TRAY_TEXT.later[locale]}
        </Button>
      </div>
    ) : null}
    <div
      className={cn(
        'relative isolate',
        hand &&
          !hand.isLast &&
          'mb-1.5 after:absolute after:inset-x-2.5 after:top-1/2 after:-bottom-1.5 after:-z-1 after:rounded-xl after:border after:border-foreground/50 after:bg-card',
      )}
    >
      <div
        ref={attach}
        onPointerDown={hand ? onPointerDown : undefined}
        className={cn(
          'flex overflow-hidden rounded-xl border bg-card *:transition-opacity',
          hand
            ? 'cursor-grab border-signal select-none'
            : 'border-dashed border-foreground/50',
          // Only its contents fade, or the card under it would show through.
          isDragged && 'cursor-grabbing *:opacity-40',
        )}
      >
        {hand ? (
          <span
            aria-hidden
            data-grip
            className='grid w-12 shrink-0 touch-none place-content-center justify-items-center gap-1.5 border-r border-signal bg-signal font-mono text-lg leading-none font-semibold text-background'
          >
            {hand.number}
            <svg viewBox='0 0 16 10' className='w-4 fill-current'>
              {[2, 8, 14].map((x) => (
                <path
                  key={x}
                  d={`M${x} .5a1.5 1.5 0 1 1-.01 0zM${x} 6.5a1.5 1.5 0 1 1-.01 0z`}
                />
              ))}
            </svg>
          </span>
        ) : null}
        <div className='grid min-w-0 flex-1 items-center px-3.5 py-2.5 leading-normal text-pretty sm:text-lg sm:leading-normal'>
          <p aria-live='polite' className='[grid-area:1/1]'>
            {hand ? <span className='sr-only'>{hand.count}. </span> : null}
            {hand?.text ?? SORTING_TRAY_TEXT.empty[locale]}
          </p>
          {hand
            ? texts.map((text) => (
                <span
                  key={text}
                  aria-hidden
                  className='invisible [grid-area:1/1]'
                >
                  {text}
                </span>
              ))
            : null}
        </div>
      </div>
    </div>
  </div>
)

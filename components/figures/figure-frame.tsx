import { Button } from '@/components/ui/button'
import { PauseIcon } from '@/components/ui/pause-icon'
import { PlayIcon } from '@/components/ui/play-icon'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { FigureFrameProps } from '@/lib/labs/types'

export const FigureFrame = ({
  locale,
  caption,
  children,
  playback: { attach, playing, paused, still, onToggle },
}: FigureFrameProps) => (
  <figure
    ref={attach}
    data-playing={playing ? '' : undefined}
    className='group/figure overflow-hidden rounded-3xl border bg-card text-card-foreground'
  >
    <div className='px-3 py-6 sm:px-7'>{children}</div>
    <div className='flex items-center justify-between gap-4 border-t py-3 pr-3 pl-5 sm:pl-7'>
      <figcaption className='text-sm leading-relaxed text-pretty'>
        {caption}
      </figcaption>
      {still ? null : (
        <Button
          variant='ghost'
          size='icon'
          className='noscript:hidden'
          aria-label={LAB_TEXT[paused ? 'play' : 'pause'][locale]}
          onClick={onToggle}
        >
          {paused ? (
            <PlayIcon className='size-5' />
          ) : (
            <PauseIcon className='size-5' />
          )}
        </Button>
      )}
    </div>
  </figure>
)

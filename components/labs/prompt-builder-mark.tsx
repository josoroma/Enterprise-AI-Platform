import { cn } from '@/lib/design/cn'
import { MARK_LOOKS } from '@/lib/labs/prompt-builder/constants'
import type { Mark } from '@/lib/labs/prompt-builder/types'

type PromptBuilderMarkProps = {
  /** The line, for the thread that reaches it. */
  id: string
  mark: Mark
  /** Whether a thread reaches it. */
  isTied: boolean
}

/**
 * Where a line comes from, on the edge of the sheet that faces the pieces. What
 * was made up has a loose thread, short enough to stay away from every piece
 * and from the threads that pass beside it. With some truth in it, the thread
 * of that truth takes its place.
 */
export const PromptBuilderMark = ({
  id,
  mark,
  isTied,
}: PromptBuilderMarkProps) => {
  const { icon, className } = MARK_LOOKS[mark]
  return (
    <span
      aria-hidden
      data-port='line'
      data-id={id}
      className={cn(
        'absolute top-1.5 -left-3 grid size-6 place-items-center rounded-full border-[1.5px] transition-colors duration-300',
        className,
      )}
    >
      <svg
        viewBox='0 0 24 24'
        strokeWidth={2.5}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='size-4 fill-none stroke-current'
      >
        <path d={icon} />
      </svg>
      {mark === 'invented' && !isTied ? (
        <>
          <svg
            viewBox='0 0 20 12'
            strokeWidth={2}
            strokeLinecap='round'
            className='absolute top-1/2 right-full hidden h-3 w-5 -translate-y-1/2 fill-none stroke-current @2xl:block'
          >
            <path d='M20 6q-3 -7 -6 0t-6 0t-5 1' />
          </svg>
          <svg
            viewBox='0 0 8 12'
            strokeWidth={2}
            strokeLinecap='round'
            className='absolute top-1/2 right-full h-3 w-2 -translate-y-1/2 fill-none stroke-current @2xl:hidden'
          >
            <path d='M8 6q-1.75 -6 -3.5 0t-3 1' />
          </svg>
        </>
      ) : null}
    </span>
  )
}

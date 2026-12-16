import { cn } from '@/lib/design/cn'
import { MARK_LOOKS } from '@/lib/labs/prompt-tests/constants'
import type { Mark } from '@/lib/labs/prompt-tests/types'

type PromptTestsMarkProps = { mark: Mark; radius: number }

/** How a case went, around the middle of its place. */
export const PromptTestsMark = ({ mark, radius }: PromptTestsMarkProps) => {
  const { disc, icon, path } = MARK_LOOKS[mark]
  return (
    <>
      <circle
        r={radius - 1}
        strokeWidth={2}
        strokeDasharray={mark === 'waiting' ? '3.5 3.5' : undefined}
        className={disc}
      />
      {path === '' ? null : (
        <path
          d={path}
          transform={`scale(${radius / 13})`}
          strokeWidth={2.25}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={cn('fill-none', icon)}
        />
      )}
    </>
  )
}

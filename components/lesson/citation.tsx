import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LESSON_TEXT } from '@/lib/lesson/constants'
import { sourceAnchor } from '@/lib/lesson/utils'

type CitationProps = {
  sourceId: string
  number: number
  /** Right after another citation, with no words to keep the two apart. */
  isAdjacent: boolean
  locale: Locale
}

export const Citation = ({
  sourceId,
  number,
  isAdjacent,
  locale,
}: CitationProps) => (
  <sup className={cn('text-xs leading-none font-medium', isAdjacent && 'ml-2')}>
    {/*
     * The body breaks long words, and would split 12 into 1 and 2. The area to
     * press ends where the next citation's starts, and reaches further down
     * than up, where the letters of the line above are closer.
     */}
    <a
      href={`#${sourceAnchor(sourceId)}`}
      aria-label={fillText(LESSON_TEXT.citation[locale], { number })}
      className='relative rounded-sm px-0.5 py-2 whitespace-nowrap text-signal no-underline after:absolute after:-inset-x-1 after:-top-1 after:-bottom-2.5 hover:underline'
    >
      {number}
    </a>
  </sup>
)

'use client'

import { useLessonOutline } from '@/hooks/use-lesson-outline'
import type { Locale } from '@/lib/i18n/types'
import { LESSON_TEXT } from '@/lib/lesson/constants'
import type { OutlineEntry } from '@/lib/lesson/types'

type LessonOutlineProps = { entries: OutlineEntry[]; locale: Locale }

/** The list beside the text on wide screens. It marks the part being read. */
export const LessonOutline = ({ entries, locale }: LessonOutlineProps) => {
  const { nav, current } = useLessonOutline(entries)
  return (
    <nav
      ref={nav}
      aria-labelledby='outline-title'
      className='sticky top-24 hidden max-h-[calc(100dvh-7rem)] self-start overflow-y-auto pb-4 lg:block'
    >
      <p id='outline-title' className='pl-4 text-sm font-semibold'>
        {LESSON_TEXT.outline[locale]}
      </p>
      <ol className='mt-2 grid gap-2'>
        {entries.map((entry, index) => (
          <li
            key={entry.anchor}
            data-break={
              entry.kind === 'part' && entries[index - 1]?.kind === 'section'
                ? ''
                : undefined
            }
            className='data-break:mt-1 data-break:border-t data-break:pt-3'
          >
            <a
              href={`#${entry.anchor}`}
              aria-current={entry.anchor === current ? 'location' : undefined}
              className='flex min-h-11 items-center rounded-r-lg border-l-2 border-transparent py-2 pr-2 pl-4 text-sm leading-snug text-pretty hover:bg-accent aria-[current=location]:border-signal aria-[current=location]:font-semibold aria-[current=location]:text-signal aria-[current=location]:hover:text-foreground'
            >
              {entry.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

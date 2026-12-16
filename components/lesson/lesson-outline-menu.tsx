import type { Locale } from '@/lib/i18n/types'
import { LESSON_TEXT } from '@/lib/lesson/constants'
import type { OutlineEntry } from '@/lib/lesson/types'

type LessonOutlineMenuProps = { entries: OutlineEntry[]; locale: Locale }

/** The same list on small screens: closed, and above the text it links to. */
export const LessonOutlineMenu = ({
  entries,
  locale,
}: LessonOutlineMenuProps) => (
  <details className='group mt-10 border-y lg:hidden'>
    <summary className='flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden'>
      {LESSON_TEXT.outline[locale]}
      <svg
        aria-hidden
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth={2.25}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='size-5 transition-transform group-open:rotate-180'
      >
        <path d='m6 9.5 6 6 6-6' />
      </svg>
    </summary>
    <nav aria-label={LESSON_TEXT.outline[locale]} className='pb-3'>
      <ol className='grid gap-2'>
        {entries.map((entry) => (
          <li key={entry.anchor}>
            <a
              href={`#${entry.anchor}`}
              className='flex min-h-11 items-center py-2 leading-snug text-pretty hover:text-signal'
            >
              {entry.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  </details>
)

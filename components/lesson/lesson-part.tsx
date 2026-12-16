import type { ReactNode } from 'react'

import type { Locale } from '@/lib/i18n/types'
import type { LESSON_PARTS } from '@/lib/lesson/constants'
import { PART_TEXT } from '@/lib/lesson/constants'

type LessonPartProps = {
  part: (typeof LESSON_PARTS)[number]
  intro?: string
  locale: Locale
  children: ReactNode
}

/** A part every lesson has, below the rule that closes the explanation. */
export const LessonPart = ({
  part,
  intro,
  locale,
  children,
}: LessonPartProps) => (
  <section
    id={part}
    aria-labelledby={`${part}-title`}
    className='border-t pt-10 sm:pt-12'
  >
    <h2
      id={`${part}-title`}
      className='text-3xl leading-tight font-semibold tracking-tight text-balance'
    >
      {PART_TEXT[part][locale]}
    </h2>
    {intro ? (
      <p className='mt-3 max-w-[68ch] leading-relaxed text-pretty'>{intro}</p>
    ) : null}
    {children}
  </section>
)

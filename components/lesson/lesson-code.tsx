import { useId } from 'react'

import type { Block } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { CODE_TEXT } from '@/lib/lesson/constants'

type LessonCodeProps = {
  block: Extract<Block, { kind: 'code' }>
  locale: Locale
}

/**
 * Code keeps its lines, because in YAML and Python the indentation is part of
 * the meaning. On a phone it scrolls sideways inside its box, which the
 * keyboard can reach.
 */
export const LessonCode = ({ block, locale }: LessonCodeProps) => {
  const captionId = useId()
  const lines = block.code[locale].split('\n')
  const marked = new Set(block.highlight)
  return (
    <figure className='max-w-184 min-w-0'>
      <figcaption id={captionId} className='pb-2 text-sm font-medium'>
        {plainText(block.caption[locale])}
      </figcaption>
      <section
        aria-labelledby={captionId}
        tabIndex={0}
        className='overflow-x-auto rounded-xl border bg-muted/50 py-4'
      >
        <pre
          translate='no'
          className='w-max min-w-full font-mono text-sm leading-relaxed'
        >
          <code>
            {lines.map((line, index) => {
              const isMarked = marked.has(index + 1)
              return (
                <span
                  key={index}
                  className={cn(
                    'block pr-5',
                    // Only these have a border, the one thing left of the
                    // highlight in a contrast theme.
                    isMarked
                      ? 'border-l-4 border-signal bg-signal/10 pl-4'
                      : 'pl-5',
                  )}
                >
                  {isMarked && (
                    // Out of the selection, so that copied code is only code.
                    <span className='sr-only select-none'>
                      {CODE_TEXT.marked[locale]}
                    </span>
                  )}
                  {`${line}\n`}
                </span>
              )
            })}
          </code>
        </pre>
      </section>
    </figure>
  )
}

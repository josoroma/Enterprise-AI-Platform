import { useId } from 'react'

import { RichText } from '@/components/lesson/rich-text'
import type { Block, Source, Term } from '@/lib/content/schema'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'

type LessonTableProps = {
  block: Extract<Block, { kind: 'table' }>
  terms: Term[]
  sources: Source[]
  locale: Locale
}

/**
 * Up to three columns fit on a phone. Wider content scrolls sideways inside its
 * box, which the keyboard can reach.
 */
export const LessonTable = ({
  block,
  terms,
  sources,
  locale,
}: LessonTableProps) => {
  const captionId = useId()
  return (
    <section
      aria-labelledby={captionId}
      tabIndex={0}
      // Room at the end for the area to press of a citation in the last column,
      // which would make a table that fits scroll by a few pixels.
      className='@container -mr-1 overflow-x-auto rounded-sm pr-1'
    >
      <table
        className={cn(
          'w-full border-collapse text-left leading-relaxed @max-3xs:hyphens-auto',
          block.columns.length === 3 && 'sm:min-w-xl',
          block.columns.length === 4 && 'min-w-3xl',
        )}
      >
        <caption
          id={captionId}
          className='pb-3 text-left text-lg font-semibold text-pretty'
        >
          <RichText
            text={block.caption[locale]}
            terms={terms}
            sources={sources}
            locale={locale}
          />
        </caption>
        <thead>
          <tr className='border-b-2 border-foreground/60'>
            {block.columns.map((column) => (
              <th
                key={column[locale]}
                scope='col'
                className='py-2.5 pr-4 align-bottom text-sm font-semibold last:pr-0 sm:pr-6'
              >
                <RichText
                  text={column[locale]}
                  terms={terms}
                  sources={sources}
                  locale={locale}
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className='border-b'>
              {row.map((cell, cellIndex) => {
                const Cell = cellIndex === 0 ? 'th' : 'td'
                return (
                  <Cell
                    key={cellIndex}
                    scope={cellIndex === 0 ? 'row' : undefined}
                    className={cn(
                      'py-3 pr-4 align-top text-pretty last:pr-0 sm:pr-6',
                      cellIndex === 0 ? 'font-medium' : 'font-normal',
                    )}
                  >
                    <RichText
                      text={cell[locale]}
                      terms={terms}
                      sources={sources}
                      locale={locale}
                    />
                  </Cell>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

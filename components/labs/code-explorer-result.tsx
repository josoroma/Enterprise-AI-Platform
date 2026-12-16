import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import {
  CODE_EXPLORER_TEXT,
  CODE_TEXT,
  RESULT_LOOKS,
} from '@/lib/labs/code-explorer/constants'
import type { ResultView } from '@/lib/labs/code-explorer/types'

type CodeExplorerResultProps = { locale: Locale; result: ResultView | null }

/** The last call as code, and what it returned. Long results scroll inside. */
export const CodeExplorerResult = ({
  locale,
  result,
}: CodeExplorerResultProps) => (
  <div className='relative grid min-h-36 grid-cols-[minmax(0,1fr)] @[40rem]:min-h-40'>
    {result ? (
      <div className='grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-2xl border @[40rem]:absolute @[40rem]:inset-0'>
        <div className='flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-b bg-muted px-3 py-2'>
          <code
            lang='en'
            className={cn('min-w-0 leading-snug wrap-anywhere', CODE_TEXT)}
          >
            {result.name}
          </code>
          {result.added ? (
            <span className='text-sm font-medium'>{result.added}</span>
          ) : null}
        </div>
        <div
          key={result.turn}
          role='group'
          aria-label={pick(CODE_EXPLORER_TEXT.result, locale)}
          tabIndex={0}
          className={cn(
            'max-h-48 overflow-y-auto overscroll-contain px-3 py-2 leading-snug -outline-offset-2 @[40rem]:max-h-none',
            CODE_TEXT,
          )}
        >
          {result.rows.map(({ id, place, isApart, pieces, look }) => (
            <p
              key={id}
              className={cn(
                'py-px wrap-anywhere whitespace-pre-wrap',
                RESULT_LOOKS[look],
              )}
            >
              <span
                className={cn(
                  look === 'plain' &&
                    pieces.length > 0 &&
                    'text-muted-foreground',
                  isApart && 'block',
                )}
              >
                {place}
              </span>
              {pieces.map(({ id, text, isMatch }) =>
                isMatch ? (
                  <mark
                    key={id}
                    className='rounded-sm bg-signal/15 font-semibold text-foreground underline decoration-signal decoration-2 underline-offset-2'
                  >
                    {text}
                  </mark>
                ) : (
                  <span key={id}>{text}</span>
                ),
              )}
            </p>
          ))}
        </div>
      </div>
    ) : (
      <p className='grid place-items-center rounded-2xl border border-dashed border-foreground/35 px-6 py-4 text-center text-sm text-balance text-muted-foreground'>
        {pick(CODE_EXPLORER_TEXT.resultEmpty, locale)}
      </p>
    )}
  </div>
)

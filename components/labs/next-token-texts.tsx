import { NextTokenTiles } from '@/components/labs/next-token-tiles'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { Locale } from '@/lib/i18n/types'
import { NEXT_TOKEN_TEXT } from '@/lib/labs/next-token/constants'
import type { NextTokenView } from '@/lib/labs/next-token/types'

type NextTokenTextsProps = NonNullable<NextTokenView['writing']> & {
  locale: Locale
}

/** Every answer under the same limit, so one can be seen ending before it. */
export const NextTokenTexts = ({
  texts,
  lastLimit,
  isStill,
  locale,
}: NextTokenTextsProps) => (
  <ol className='grid gap-6 px-2 sm:px-0'>
    {texts.map(
      ({ id, label, prompt, status, isWhole, narrow, wide, description }) => (
        <li key={id} className='grid gap-2'>
          {/* Stacked on a phone, or a longer status would move what is below. */}
          <div className='@xl:flex @xl:items-baseline @xl:justify-between @xl:gap-4'>
            <h4 className='font-medium'>{label}</h4>
            <p className='text-sm'>
              {isWhole ? (
                <CheckIcon className='mr-1 inline-block size-4 align-[-0.2em] text-success' />
              ) : (
                <CrossIcon className='mr-1 inline-block size-4 align-[-0.2em] text-destructive' />
              )}
              {status}
            </p>
          </div>
          <p className='text-sm leading-snug text-pretty text-muted-foreground'>
            {NEXT_TOKEN_TEXT.request[locale]}{' '}
            <span className='text-foreground'>{prompt}</span>
          </p>
          <div role='img' aria-label={description}>
            <NextTokenTiles
              drawing={narrow}
              lastLimit={lastLimit}
              isStill={isStill}
              className='mx-auto max-w-md @xl:hidden'
            />
            <NextTokenTiles
              drawing={wide}
              lastLimit={lastLimit}
              isStill={isStill}
              className='hidden @xl:block'
            />
          </div>
        </li>
      ),
    )}
  </ol>
)

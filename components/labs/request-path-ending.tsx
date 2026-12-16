import { RequestPathPicture } from '@/components/labs/request-path-picture'
import { RequestPathToken } from '@/components/labs/request-path-token'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import {
  REQUEST_PATH_TEXT,
  RESULT_PLACE,
} from '@/lib/labs/request-path/constants'
import type { Ending } from '@/lib/labs/request-path/types'

type RequestPathEndingProps = {
  locale: Locale
  ending: Ending | null
  /** Everything that can be read here. */
  endings: readonly Omit<Ending, 'number'>[]
}

/**
 * How the request in front of the reader ended, with its mark on the road. Every
 * ending is also there unseen, in the same place, so the tallest one sets the
 * height and the road below never moves.
 */
export const RequestPathEnding = ({
  locale,
  ending,
  endings,
}: RequestPathEndingProps) => (
  <div className='grid min-w-0 flex-[1_1_22rem] grid-cols-[minmax(0,1fr)] rounded-2xl border px-4 py-2.5 text-sm leading-relaxed max-sm:order-first'>
    {endings.map(({ verdict, text, hasPicture }) => (
      <div key={text} aria-hidden className={cn(RESULT_PLACE, 'invisible')}>
        <p className='flex-[1_1_8rem] text-pretty'>
          <span className='mr-2 inline-block h-5.5 w-10 align-[-0.4em]' />
          <strong className='font-semibold'>{verdict}</strong> {text}
        </p>
        {hasPicture ? <RequestPathPicture /> : null}
      </div>
    ))}
    <div className={RESULT_PLACE}>
      <p aria-live='polite' className='flex-[1_1_8rem] text-pretty'>
        {ending ? (
          <>
            <svg
              aria-hidden
              viewBox='-20 -11 40 22'
              className='mr-2 inline-block h-5.5 w-10 align-[-0.4em]'
            >
              <RequestPathToken
                token={{ ...ending, isPicked: false, isRunning: false }}
                isDown={false}
              />
            </svg>
            <strong className='font-semibold'>{ending.verdict}</strong>{' '}
            {ending.text}
          </>
        ) : (
          <span className='text-muted-foreground'>
            {REQUEST_PATH_TEXT.noEnding[locale]}
          </span>
        )}
      </p>
      {ending?.hasPicture ? <RequestPathPicture /> : null}
    </div>
  </div>
)

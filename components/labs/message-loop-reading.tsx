import { RichText } from '@/components/lesson/rich-text'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { Locale } from '@/lib/i18n/types'
import type { ReadingView } from '@/lib/labs/message-loop/types'

type MessageLoopReadingProps = { reading: ReadingView; locale: Locale }

/** Whether the choice was right and why, then the response that came with it. */
export const MessageLoopReading = ({
  reading: { tone, verdict, text, news },
  locale,
}: MessageLoopReadingProps) => (
  <>
    {tone === 'right' ? (
      <CheckIcon className='mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-success' />
    ) : null}
    {tone === 'wrong' ? (
      <CrossIcon className='mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-destructive' />
    ) : null}
    {verdict ? (
      <>
        <strong className='font-semibold'>{verdict}</strong>{' '}
      </>
    ) : null}
    <RichText text={text} terms={[]} sources={[]} locale={locale} />
    {news ? <span className='sr-only'> {news}</span> : null}
  </>
)

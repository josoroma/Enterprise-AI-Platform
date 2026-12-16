import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { DATASET_CURATOR_TEXT } from '@/lib/labs/dataset-curator/constants'

type DatasetCuratorExchangeProps = {
  locale: Locale
  question: string
  answer: string
  isRemoved?: boolean
}

/**
 * What an example holds: a question, and the answer it teaches. A phone has the
 * names on the line of their texts, to keep the drawing on the same screen. The
 * space after a name lets the line break there and not inside a word.
 */
export const DatasetCuratorExchange = ({
  locale,
  question,
  answer,
  isRemoved = false,
}: DatasetCuratorExchangeProps) => (
  <dl className='grid grid-cols-[minmax(0,1fr)] content-start gap-1 leading-snug @xl:gap-1.5'>
    <div>
      <dt className='mr-0.5 inline text-sm leading-snug text-muted-foreground @xl:block'>
        {DATASET_CURATOR_TEXT.question[locale]}
        <span className='@xl:hidden'>:</span>
      </dt>{' '}
      <dd className='inline @xl:block'>{question}</dd>
    </div>
    <div>
      <dt className='mr-0.5 inline text-sm leading-snug text-muted-foreground @xl:block'>
        {DATASET_CURATOR_TEXT.answer[locale]}
        <span className='@xl:hidden'>:</span>
      </dt>{' '}
      <dd
        className={cn(
          'inline font-medium @xl:block',
          isRemoved && 'line-through',
        )}
      >
        {answer}
      </dd>
    </div>
  </dl>
)

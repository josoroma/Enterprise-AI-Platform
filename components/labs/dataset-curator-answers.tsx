import { DatasetCuratorAnswer } from '@/components/labs/dataset-curator-answer'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { COLUMN_GRIDS } from '@/lib/labs/dataset-curator/constants'
import type { TestView } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorAnswersProps = {
  locale: Locale
  topics: { id: string; test: TestView | null }[]
  runs: number
  still: boolean
}

/**
 * The same answers in words, one after another or under their columns. There
 * the verdicts, the questions and the answers are three rows for all of them.
 */
export const DatasetCuratorAnswers = ({
  locale,
  topics,
  runs,
  still,
}: DatasetCuratorAnswersProps) => (
  <ul
    className={cn(
      'grid grid-cols-[minmax(0,1fr)] gap-y-4 px-2 pt-3 @xl:gap-y-1 @xl:px-0 @xl:pt-1',
      COLUMN_GRIDS[topics.length],
    )}
  >
    {topics.map(({ id, test }) =>
      test ? (
        <DatasetCuratorAnswer
          key={id}
          locale={locale}
          test={test}
          runs={runs}
          still={still}
        />
      ) : (
        <li key={id} aria-hidden className='hidden @xl:block' />
      ),
    )}
  </ul>
)

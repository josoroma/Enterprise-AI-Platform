import { EmbeddingMapBadge } from '@/components/labs/embedding-map-badge'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { EMBEDDING_MAP_TEXT } from '@/lib/labs/embedding-map/constants'
import type { MapResults } from '@/lib/labs/embedding-map/types'

type EmbeddingMapResultsProps = {
  locale: Locale
  results: MapResults
  /** The most rows there can be. */
  size: number
}

export const EmbeddingMapResults = ({
  locale,
  results: { title, columns, rows },
  size,
}: EmbeddingMapResultsProps) => (
  // Room for every row, so the controls below stay where they are.
  <div
    style={{ ['--rows' as string]: size }}
    className='min-h-[calc(5.6rem+var(--rows)*7.7rem)] overflow-x-auto @2xs:min-h-[calc(5.6rem+var(--rows)*5.35rem)] @md:min-h-[calc(5.6rem+var(--rows)*3.95rem)] @2xl:min-h-0'
  >
    <table className='w-full border-collapse text-left @max-3xs:hyphens-auto'>
      <caption className='pb-2 text-left font-medium'>{title}</caption>
      <thead className='text-sm text-muted-foreground'>
        <tr className='border-b'>
          <th scope='col' className='py-2 pr-2 font-normal @2xs:pr-3'>
            {pick(EMBEDDING_MAP_TEXT.article, locale)}
          </th>
          {columns.map((column) => (
            <th
              key={column}
              scope='col'
              className='py-2 pl-2 text-right font-normal @2xs:pl-3'
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td
              colSpan={columns.length + 1}
              className='h-[calc(var(--rows)*5.35rem)] border-b px-4 text-center text-balance @md:h-[calc(var(--rows)*3.95rem)]'
            >
              {pick(EMBEDDING_MAP_TEXT.noResults, locale)}
            </td>
          </tr>
        ) : null}
        {rows.map(({ number, title: article, topic, measures }) => (
          <tr key={number} className='border-b'>
            <th scope='row' className='py-2.5 pr-2 font-normal @2xs:pr-3'>
              <span className='flex items-center gap-2 @2xs:gap-3'>
                <EmbeddingMapBadge number={number} lit />
                <span className='grid leading-snug'>
                  <span className='text-pretty'>{article}</span>
                  <span className='text-sm text-muted-foreground'>{topic}</span>
                </span>
              </span>
            </th>
            {measures.map((measure, index) => (
              <td
                key={columns[index]}
                className='py-2.5 pl-2 text-right font-mono text-sm tabular-nums @2xs:pl-3'
              >
                {measure}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

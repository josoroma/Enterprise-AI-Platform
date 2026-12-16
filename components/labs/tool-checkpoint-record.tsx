import { cn } from '@/lib/design/cn'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { TOOL_CHECKPOINT_TEXT } from '@/lib/labs/tool-checkpoint/constants'
import type { RecordRow } from '@/lib/labs/tool-checkpoint/types'
import { nameBatch } from '@/lib/labs/tool-checkpoint/view'

type ToolCheckpointRecordProps = {
  locale: Locale
  title: string
  runs: readonly number[]
  rows: readonly RecordRow[]
}

/** How many went wrong with the rule in each place, batch by batch. */
export const ToolCheckpointRecord = ({
  locale,
  title,
  runs,
  rows,
}: ToolCheckpointRecordProps) => (
  <table className='w-full max-w-md text-sm'>
    <caption className='pb-1.5 text-left font-medium text-balance'>
      {title}
    </caption>
    <thead className='sr-only'>
      <tr>
        <th scope='col'>{TOOL_CHECKPOINT_TEXT.place[locale]}</th>
        {runs.map((run) => (
          <th key={run} scope='col'>
            {nameBatch(run, locale)}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(({ place, name, cells, isCurrent }) => (
        <tr key={place} className='border-t'>
          <th
            scope='row'
            className={cn(
              'py-1.5 pr-3 text-left font-normal',
              isCurrent && 'font-semibold',
            )}
          >
            {name}
          </th>
          {cells.map(({ run, harm, isCurrent: isNow }) => (
            <td key={run} className='w-11 py-1 text-center tabular-nums'>
              <span
                className={cn(
                  'inline-flex h-7 min-w-9 items-center justify-center rounded-full border border-transparent px-2',
                  harm === 0 && 'font-semibold text-success',
                  isNow && 'border-signal bg-signal/8',
                )}
              >
                {harm === null ? (
                  <>
                    <span aria-hidden className='text-muted-foreground'>
                      ·
                    </span>
                    <span className='sr-only'>
                      {TOOL_CHECKPOINT_TEXT.untried[locale]}
                    </span>
                  </>
                ) : (
                  formatNumber(harm, locale)
                )}
              </span>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

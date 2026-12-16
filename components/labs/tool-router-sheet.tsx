import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { TOOL_ROUTER_TEXT } from '@/lib/labs/tool-router/constants'
import type { SheetRow } from '@/lib/labs/tool-router/types'
import { cn } from '@/lib/design/cn'

type ToolRouterSheetProps = {
  locale: Locale
  sheet: { rows: readonly SheetRow[]; others: readonly string[] }
}

/** Everything Claude has to choose with, word for word. */
export const ToolRouterSheet = ({
  locale,
  sheet: { rows, others },
}: ToolRouterSheetProps) => (
  <section className='@container grid grid-cols-[minmax(0,1fr)] gap-2'>
    <h4 className='text-sm font-medium'>
      {pick(TOOL_ROUTER_TEXT.sheet, locale)}
    </h4>
    <dl className='grid grid-cols-[minmax(0,1fr)] divide-y rounded-2xl border text-sm leading-relaxed'>
      {rows.map(({ id, letter, name, text, isNew, ...row }) => (
        <div
          key={id}
          className={cn(
            'grid grid-cols-[minmax(0,1fr)] gap-x-5 px-4 py-2.5 transition-colors first:rounded-t-2xl last:rounded-b-2xl @[38rem]:grid-cols-[12rem_minmax(0,1fr)]',
            isNew && 'bg-signal/8',
          )}
        >
          <dt className='flex flex-wrap items-baseline gap-x-2 font-medium'>
            {letter ? <span>{letter}</span> : null}
            <span className={cn(row.isCodeName && 'font-mono')}>{name}</span>
            {isNew ? (
              <span className='rounded-full border border-signal px-2 text-xs leading-5 font-normal'>
                {pick(TOOL_ROUTER_TEXT.isNew, locale)}
              </span>
            ) : null}
          </dt>
          <dd
            className={cn(
              'text-pretty wrap-anywhere',
              row.isCodeText && 'font-mono',
            )}
          >
            {text}
          </dd>
        </div>
      ))}
      {others.length > 0 ? (
        <div className='grid grid-cols-[minmax(0,1fr)] gap-x-5 px-4 py-2.5 @[38rem]:grid-cols-[12rem_minmax(0,1fr)]'>
          <dt className='font-medium'>
            {pick(TOOL_ROUTER_TEXT.foreign, locale)}
          </dt>
          <dd className='font-mono'>{others.join(', ')}</dd>
        </div>
      ) : null}
    </dl>
  </section>
)

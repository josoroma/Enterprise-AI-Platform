import type { Locale } from '@/lib/i18n/types'
import { TOKEN_SPLITTER_TEXT } from '@/lib/labs/token-splitter/constants'
import type { Stat } from '@/lib/labs/token-splitter/types'

type TokenSplitterStatsProps = { stats: Stat[]; locale: Locale }

export const TokenSplitterStats = ({
  stats,
  locale,
}: TokenSplitterStatsProps) => (
  <div className='grid gap-3'>
    <dl className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,4.4rem),1fr))] gap-3'>
      {stats.map(({ id, value }) => (
        <div key={id} className='flex flex-col-reverse justify-end gap-1'>
          <dt className='text-sm leading-snug'>
            {TOKEN_SPLITTER_TEXT[id][locale]}
          </dt>
          <dd className='font-mono text-2xl font-medium tabular-nums'>
            {value}
          </dd>
        </div>
      ))}
    </dl>
    <p className='text-sm leading-relaxed text-pretty text-muted-foreground'>
      {TOKEN_SPLITTER_TEXT.statsNote[locale]}
    </p>
  </div>
)

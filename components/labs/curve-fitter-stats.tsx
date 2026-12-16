import { CurveFitterDot } from '@/components/labs/curve-fitter-dot'
import type { Locale } from '@/lib/i18n/types'
import { CURVE_FITTER_TEXT } from '@/lib/labs/curve-fitter/constants'
import type { CurveFitterView } from '@/lib/labs/curve-fitter/types'

type CurveFitterStatsProps = CurveFitterView['stats'] & { locale: Locale }

/** The two errors now. Their marks are the key to both drawings. */
export const CurveFitterStats = ({
  title,
  items,
  locale,
}: CurveFitterStatsProps) => (
  <div className='grid gap-2'>
    <div>
      <p className='text-sm font-medium'>{title}</p>
      <p className='text-sm text-pretty text-muted-foreground'>
        {CURVE_FITTER_TEXT.errorHelp[locale]}
      </p>
    </div>
    <dl className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,7.25rem),1fr))] gap-x-4 gap-y-1'>
      {items.map(({ id, name, value }) => (
        <div key={id}>
          <dt className='flex items-baseline gap-1.5 text-sm leading-snug'>
            <CurveFitterDot kind={id} />
            <span className='min-w-0 first-letter:uppercase'>{name}</span>
          </dt>
          <dd className='font-mono text-2xl font-medium tabular-nums'>
            {value ?? (
              <>
                <span aria-hidden>?</span>
                <span className='sr-only'>
                  {CURVE_FITTER_TEXT.hidden[locale]}
                </span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  </div>
)

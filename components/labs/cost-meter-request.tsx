import { CostMeterBlocks } from '@/components/labs/cost-meter-blocks'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  COST_METER_TEXT as TEXT,
  TOKEN_STEP,
} from '@/lib/labs/cost-meter/constants'
import type { PartText, RequestPicture } from '@/lib/labs/cost-meter/types'
import type { CostMeterSpec } from '@/lib/labs/schema'

type CostMeterRequestProps = {
  locale: Locale
  total: string
  parts: PartText[]
  description: string
  narrow: RequestPicture
  wide: RequestPicture
  limits: Pick<NonNullable<CostMeterSpec['tokens']>, 'fresh' | 'answer'>
  fresh: number
  answer: number
  isCached: boolean
  onFreshChange: (tokens: number) => void
  onAnswerChange: (tokens: number) => void
  onCachedChange: (isCached: boolean) => void
}

/** What one request costs, with the controls that change it. */
export const CostMeterRequest = ({
  locale,
  total,
  parts,
  description,
  narrow,
  wide,
  limits,
  onCachedChange,
  ...lengths
}: CostMeterRequestProps) => {
  const tokens = (n: number) =>
    fillText(TEXT.tokens[locale], { n: formatNumber(n, locale) })
  return (
    // The switch goes above the picture: on a phone the lines of the chart and
    // the block that flattens are then on the same screen as the switch.
    <div className='grid grid-cols-[minmax(0,1fr)] items-center gap-x-7 gap-y-1 @[38rem]/lab:grid-cols-[minmax(0,1fr)_17.5rem]'>
      <div className='flex flex-wrap items-baseline justify-between gap-x-4'>
        <h4 className='text-sm font-medium'>{TEXT.request[locale]}</h4>
        <span className='font-semibold tabular-nums'>{total}</span>
      </div>
      <Switch
        label={TEXT.cache[locale]}
        checked={lengths.isCached}
        onCheckedChange={onCachedChange}
      />
      <div className='self-start'>
        <div role='img' aria-label={description}>
          <CostMeterBlocks
            picture={narrow}
            parts={parts}
            className='block text-[15.8px] @[19rem]/lab:text-[13px] @[46rem]/lab:hidden'
          />
          <CostMeterBlocks
            picture={wide}
            parts={parts}
            className='hidden text-[13.6px] @[46rem]/lab:block'
          />
        </div>
        <p className='pt-1 text-sm text-pretty text-muted-foreground'>
          {TEXT.scale[locale]}
        </p>
      </div>
      <div className='grid grid-cols-[minmax(0,1fr)] gap-1 self-start pt-2 @[38rem]/lab:pt-0'>
        <Slider
          label={TEXT.fresh[locale]}
          display={tokens(lengths.fresh)}
          value={lengths.fresh}
          min={limits.fresh.min}
          max={limits.fresh.max}
          step={TOKEN_STEP}
          locale={locale}
          onValueChange={lengths.onFreshChange}
        />
        <Slider
          label={TEXT.answer[locale]}
          display={tokens(lengths.answer)}
          value={lengths.answer}
          min={limits.answer.min}
          max={limits.answer.max}
          step={TOKEN_STEP}
          locale={locale}
          onValueChange={lengths.onAnswerChange}
        />
      </div>
    </div>
  )
}

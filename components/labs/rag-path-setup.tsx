import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  CUT_NAMES,
  CUTS,
  MAX_PASSAGES,
  RAG_PATH_TEXT,
} from '@/lib/labs/rag-path/constants'
import type { Cut, Setup } from '@/lib/labs/rag-path/types'

type RagPathSetupProps = {
  locale: Locale
  setup: Setup
  /** The title of the document that nobody has loaded yet. */
  late: string
  onCutChange: (cut: Cut) => void
  onCountChange: (count: number) => void
  onSyncChange: (isSynced: boolean) => void
}

export const RagPathSetup = ({
  locale,
  setup: { cut, count, isSynced },
  late,
  onCutChange,
  onCountChange,
  onSyncChange,
}: RagPathSetupProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-4'>
    <div className='grid gap-2'>
      <span aria-hidden className='text-sm font-medium'>
        {pick(RAG_PATH_TEXT.cut, locale)}
      </span>
      <SegmentedControl
        isBar
        label={pick(RAG_PATH_TEXT.cut, locale)}
        value={String(cut)}
        options={CUTS.map((size) => ({
          value: String(size),
          label: pick(CUT_NAMES[size], locale),
        }))}
        onValueChange={(value) => {
          const next = CUTS.find((size) => String(size) === value)
          if (next !== undefined) onCutChange(next)
        }}
      />
    </div>
    <Slider
      label={pick(RAG_PATH_TEXT.count, locale)}
      display={String(count)}
      value={count}
      min={1}
      max={MAX_PASSAGES}
      locale={locale}
      onValueChange={onCountChange}
    />
    <Switch
      label={fillText(pick(RAG_PATH_TEXT.load, locale), { title: late })}
      checked={isSynced}
      onCheckedChange={onSyncChange}
    />
  </div>
)

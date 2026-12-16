import type { Locale } from '@/lib/i18n/types'
import { CHAIN_BUILDER_TEXT } from '@/lib/labs/chain-builder/constants'
import type { ChainBuilderView } from '@/lib/labs/chain-builder/types'

type ChainBuilderSampleProps = ChainBuilderView['sample'] & { locale: Locale }

/** What the piece says in its present form. A phone keeps room for two lines. */
export const ChainBuilderSample = ({
  locale,
  text,
  lang,
}: ChainBuilderSampleProps) => (
  <div className='mx-2 rounded-2xl border px-4 py-2.5 sm:mx-0'>
    <p className='min-h-[2lh] leading-relaxed sm:min-h-[1lh]'>
      <span className='text-muted-foreground'>
        {CHAIN_BUILDER_TEXT.sample[locale]}
      </span>{' '}
      <span lang={lang}>{text}</span>
    </p>
  </div>
)

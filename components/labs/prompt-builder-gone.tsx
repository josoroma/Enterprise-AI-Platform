import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { PROMPT_BUILDER_TEXT } from '@/lib/labs/prompt-builder/constants'

type PromptBuilderGoneProps = { locale: Locale; text: string }

/**
 * The start of a line that the last action took out of the answer. Without it,
 * a piece that only removes text would seem to do nothing.
 */
export const PromptBuilderGone = ({ locale, text }: PromptBuilderGoneProps) => (
  <p className='flex min-h-9 items-center gap-2 pr-3 pl-5 text-sm text-muted-foreground'>
    <del className='min-w-0 truncate'>{text}</del>
    <span className='shrink-0 rounded-full border border-dashed border-foreground/60 px-2 text-xs leading-5 font-medium text-foreground'>
      {pick(PROMPT_BUILDER_TEXT.gone, locale)}
    </span>
  </p>
)

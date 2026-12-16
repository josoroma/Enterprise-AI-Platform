import { CheckIcon } from '@/components/ui/check-icon'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { PROMPT_BUILDER_TEXT } from '@/lib/labs/prompt-builder/constants'
import type { NeedView } from '@/lib/labs/prompt-builder/types'

type PromptBuilderNeedsProps = {
  locale: Locale
  title: string
  items: NeedView[]
}

/** What a good answer has, and what this one has so far. */
export const PromptBuilderNeeds = ({
  locale,
  title,
  items,
}: PromptBuilderNeedsProps) => (
  <div className='grid gap-2 pl-6 @2xl:pl-0'>
    <p className='text-sm font-medium'>{title}</p>
    <ul className='grid gap-1.5 text-sm leading-snug'>
      {items.map(({ id, label, isMet, note }) => (
        <li key={id} className='flex gap-2'>
          {isMet ? (
            <CheckIcon className='size-5 shrink-0 text-success' />
          ) : (
            <span
              aria-hidden
              className='m-0.75 size-3.5 shrink-0 rounded-full border border-foreground/60'
            />
          )}
          <span>
            {label}
            {note ? ` (${note})` : null}
            <span className='sr-only'>
              {': '}
              {pick(
                PROMPT_BUILDER_TEXT[isMet ? 'needMet' : 'needOpen'],
                locale,
              )}
            </span>
          </span>
        </li>
      ))}
    </ul>
  </div>
)

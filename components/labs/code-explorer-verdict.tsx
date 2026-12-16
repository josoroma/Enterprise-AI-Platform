import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import {
  CODE_EXPLORER_TEXT,
  TONE_LOOKS,
} from '@/lib/labs/code-explorer/constants'
import type { Verdict } from '@/lib/labs/code-explorer/types'

type CodeExplorerVerdictProps = { locale: Locale; verdict: Verdict }

/** How the last action turned out, and why. */
export const CodeExplorerVerdict = ({
  locale,
  verdict: { tone, text },
}: CodeExplorerVerdictProps) => {
  const Icon =
    tone === 'right' ? CheckIcon : tone === 'wrong' ? CrossIcon : DashIcon
  return (
    <div className='flex min-h-[3lh] items-start gap-2.5 leading-normal text-pretty'>
      <span
        key={`${tone}-${text}`}
        aria-hidden
        className={cn(
          'mt-px grid size-5.5 shrink-0 animate-pop place-items-center rounded-full border-2',
          TONE_LOOKS[tone],
        )}
      >
        <Icon className='size-3.5' />
      </span>
      <p className='min-w-0 flex-1'>
        {tone === 'part' ? null : (
          <span className='sr-only'>
            {pick(CODE_EXPLORER_TEXT[tone], locale)}{' '}
          </span>
        )}
        {text}
      </p>
    </div>
  )
}

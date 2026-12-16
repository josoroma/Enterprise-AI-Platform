import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { VERDICT_TEXT } from '@/lib/labs/trace-inspector/constants'
import type { Verdict } from '@/lib/labs/trace-inspector/types'

type TraceInspectorVerdictProps = { locale: Locale; verdict: Verdict }

/** Sits on the edge of its step, so a mark does not move the ones below. */
export const TraceInspectorVerdict = ({
  locale,
  verdict,
}: TraceInspectorVerdictProps) => (
  <span
    className={cn(
      'absolute -top-2.5 right-3 flex items-center gap-1 rounded-full border bg-card py-px pr-2 pl-1 text-xs leading-4.5 font-medium',
      verdict === 'well' && 'border-signal text-signal',
      verdict === 'failed' && 'border-destructive text-destructive',
      verdict === 'after' && 'border-dashed border-destructive text-foreground',
      verdict === 'repaired' && 'border-success text-success',
      verdict === 'gone' && 'border-foreground/40 text-foreground',
    )}
  >
    {verdict === 'failed' ? (
      <CrossIcon className='size-3.5' />
    ) : verdict === 'after' ? (
      <DashIcon className='size-3.5' />
    ) : (
      <CheckIcon className='size-3.5' />
    )}
    {VERDICT_TEXT[verdict][locale]}
  </span>
)

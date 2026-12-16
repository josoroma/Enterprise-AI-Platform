import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { COMMAND_RUN_TEXT } from '@/lib/labs/command-run/constants'
import type { VerdictView } from '@/lib/labs/command-run/types'

type CommandRunVerdictProps = {
  locale: Locale
  verdict: VerdictView | null
  reasons: readonly string[]
}

/**
 * Why the choice works or not, next to it. All the reasons are laid out in the
 * same place, so the runs below never move when the reader tries another.
 */
export const CommandRunVerdict = ({
  locale,
  verdict,
  reasons,
}: CommandRunVerdictProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] text-sm leading-snug text-pretty *:col-start-1 *:row-start-1 @[40rem]:leading-relaxed'>
    {reasons.map((reason) => (
      <p key={reason} aria-hidden className='invisible'>
        <strong className='font-semibold'>
          {COMMAND_RUN_TEXT.right[locale]}
        </strong>{' '}
        {reason}
      </p>
    ))}
    {verdict ? (
      <p key={verdict.text} className='animate-reveal'>
        <strong
          className={cn(
            'font-semibold',
            verdict.isRight ? 'text-success' : 'text-destructive',
          )}
        >
          {COMMAND_RUN_TEXT[verdict.isRight ? 'right' : 'wrong'][locale]}
        </strong>{' '}
        {verdict.text}
      </p>
    ) : (
      <p className='text-muted-foreground'>{COMMAND_RUN_TEXT.choose[locale]}</p>
    )}
  </div>
)

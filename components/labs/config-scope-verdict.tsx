import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { Verdict } from '@/lib/labs/config-scope/types'

type ConfigScopeVerdictProps = {
  verdict: Verdict
  /** Only why, next to a drawing that already shows who gets the card. */
  isShort?: boolean
}

/** Who gets the chosen card where it is now, and why. */
export const ConfigScopeVerdict = ({
  verdict: { isRight, lead, why },
  isShort = false,
}: ConfigScopeVerdictProps) => {
  const Icon = isRight ? CheckIcon : CrossIcon
  return (
    <>
      {isRight === null ? null : (
        <Icon
          className={cn(
            'mr-1 -ml-0.5 inline-block size-5 align-[-0.25em]',
            isRight ? 'text-success' : 'text-destructive',
          )}
        />
      )}
      {isShort && why !== '' ? null : (
        <span className={cn(why !== '' && 'font-semibold')}>{lead} </span>
      )}
      {why}
    </>
  )
}

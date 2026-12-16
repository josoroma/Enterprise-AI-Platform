import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'
import { TONE_STYLES } from '@/lib/labs/agent-loop/constants'
import type { Tone } from '@/lib/labs/agent-loop/types'

type AgentLoopToneProps = { tone: Tone }

/** The mark of an ending: a check, a dash or a cross in a ring. */
export const AgentLoopTone = ({ tone }: AgentLoopToneProps) => (
  <span
    aria-hidden
    className={cn(
      'flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-current *:size-4.5',
      TONE_STYLES[tone].text,
    )}
  >
    {tone === 'good' ? (
      <CheckIcon />
    ) : tone === 'limited' ? (
      <DashIcon />
    ) : (
      <CrossIcon />
    )}
  </span>
)

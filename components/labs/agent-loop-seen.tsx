import { AgentLoopTone } from '@/components/labs/agent-loop-tone'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { AGENT_LOOP_TEXT } from '@/lib/labs/agent-loop/constants'
import type { Tone } from '@/lib/labs/agent-loop/types'

type AgentLoopSeenProps = {
  locale: Locale
  tones: readonly Tone[]
  max: number
}

/** The endings found so far. Each one shows what a tool or a limit is for. */
export const AgentLoopSeen = ({ locale, tones, max }: AgentLoopSeenProps) => (
  <p className='flex min-h-6 flex-wrap items-center gap-x-3 gap-y-2 text-sm'>
    {fillText(AGENT_LOOP_TEXT.seen[locale], { at: tones.length, max })}
    <span className='flex flex-wrap gap-1'>
      {tones.map((tone, index) => (
        <AgentLoopTone key={index} tone={tone} />
      ))}
    </span>
  </p>
)

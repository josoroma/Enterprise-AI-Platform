import { AgentLoopTone } from '@/components/labs/agent-loop-tone'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import { AGENT_LOOP_TEXT } from '@/lib/labs/agent-loop/constants'
import type { EndingView } from '@/lib/labs/agent-loop/types'

type AgentLoopEndingProps = {
  locale: Locale
  ending: EndingView
  onStart: () => void
}

/** How the run ended, what it passed over and the button to run it again. */
export const AgentLoopEnding = ({
  locale,
  ending: { tone, verdict, text, unused },
  onStart,
}: AgentLoopEndingProps) => (
  <li
    aria-current='step'
    className='grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 rounded-2xl border border-foreground/60 px-3.5 py-3 text-sm leading-relaxed @max-[14rem]:grid-cols-[minmax(0,1fr)]'
  >
    <AgentLoopTone tone={tone} />
    <div className='grid gap-1.5'>
      <p className='font-semibold'>{verdict}</p>
      <p className='text-pretty'>{text}</p>
      {unused ? <p className='text-pretty'>{unused}</p> : null}
    </div>
    <div className='col-span-full @[14rem]:col-start-2'>
      <Button
        variant='outline'
        size='compact'
        className='@[14rem]:px-5'
        onClick={onStart}
      >
        {AGENT_LOOP_TEXT.startAgain[locale]}
      </Button>
    </div>
  </li>
)

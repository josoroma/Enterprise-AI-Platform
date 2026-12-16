import { AgentLoopEnding } from '@/components/labs/agent-loop-ending'
import { AgentLoopLap } from '@/components/labs/agent-loop-lap'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { AGENT_LOOP_TEXT } from '@/lib/labs/agent-loop/constants'
import type { Answer, EndingView, LapView } from '@/lib/labs/agent-loop/types'

type AgentLoopRecordProps = {
  locale: Locale
  laps: readonly LapView[]
  ending: EndingView | null
  /** What the waiting call would move. */
  cost: string
  onAnswer: (answer: Answer) => void
  onStart: () => void
}

/**
 * The laps so far, the latest first, so it stays next to the buttons that move
 * through them. A phone shows only that one.
 */
export const AgentLoopRecord = ({
  locale,
  laps,
  ending,
  cost,
  onAnswer,
  onStart,
}: AgentLoopRecordProps) => (
  <ol
    reversed
    aria-label={AGENT_LOOP_TEXT.record[locale]}
    className='grid grid-cols-[minmax(0,1fr)] content-start gap-3'
  >
    {ending ? (
      <AgentLoopEnding locale={locale} ending={ending} onStart={onStart} />
    ) : null}
    {laps.toReversed().map((lap) => (
      <AgentLoopLap key={lap.number} lap={lap}>
        {lap.outcome === 'asks' ? (
          <div className='flex flex-wrap gap-3'>
            <Button
              size='compact'
              className='@[19rem]:@max-[44rem]:px-3.5'
              onClick={() => onAnswer('approved')}
            >
              {fillText(AGENT_LOOP_TEXT.approve[locale], { cost })}
            </Button>
            <Button
              size='compact'
              variant='outline'
              className='@[19rem]:@max-[44rem]:px-3.5'
              onClick={() => onAnswer('rejected')}
            >
              {AGENT_LOOP_TEXT.reject[locale]}
            </Button>
          </div>
        ) : null}
      </AgentLoopLap>
    ))}
  </ol>
)

import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import { RESEARCH_TEAM_TEXT } from '@/lib/labs/research-team/constants'

type ResearchTeamActionsProps = {
  locale: Locale
  /** The button that sends the round, at the stages that divide the topic. */
  send: { label: string; isOff: boolean } | null
  canGoOn: boolean
  onSend: () => void
  onNext: () => void
}

/** Once a stage is solved, the way on takes the place of the main button. */
export const ResearchTeamActions = ({
  locale,
  send,
  canGoOn,
  onSend,
  onNext,
}: ResearchTeamActionsProps) =>
  send || canGoOn ? (
    <div className='flex flex-wrap gap-2 px-2 sm:gap-3 sm:px-0'>
      {send ? (
        <Button
          variant={canGoOn ? 'outline' : 'primary'}
          className='@max-xl:px-4!'
          disabled={send.isOff}
          focusableWhenDisabled
          onClick={onSend}
        >
          {send.label}
        </Button>
      ) : null}
      {canGoOn ? (
        <Button className='@max-xl:px-4!' onClick={onNext}>
          {RESEARCH_TEAM_TEXT.next[locale]}
          <ArrowRightIcon className='size-5' />
        </Button>
      ) : null}
    </div>
  ) : null

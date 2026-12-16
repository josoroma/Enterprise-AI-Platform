import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { Locale } from '@/lib/i18n/types'
import { RESEARCH_TEAM_TEXT } from '@/lib/labs/research-team/constants'
import type { Reading } from '@/lib/labs/research-team/types'

type ResearchTeamVerdictProps = Reading & { locale: Locale }

/** What is happening, after a sign that says whether the choice was right. */
export const ResearchTeamVerdict = ({
  tone,
  text,
  locale,
}: ResearchTeamVerdictProps) => (
  <>
    {tone === 'right' ? (
      <CheckIcon className='mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-success' />
    ) : null}
    {tone === 'wrong' ? (
      <CrossIcon className='mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-destructive' />
    ) : null}
    {tone === 'plain' ? null : (
      <span className='sr-only'>{RESEARCH_TEAM_TEXT[tone][locale]}: </span>
    )}
    {text}
  </>
)

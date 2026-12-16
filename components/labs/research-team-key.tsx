import { ResearchTeamDot } from '@/components/labs/research-team-dot'
import type { Locale } from '@/lib/i18n/types'
import { RESEARCH_TEAM_TEXT } from '@/lib/labs/research-team/constants'

type ResearchTeamKeyProps = { locale: Locale }

/** What the dots of a part mean. */
export const ResearchTeamKey = ({ locale }: ResearchTeamKeyProps) => (
  <ul className='flex flex-wrap gap-x-4 gap-y-1 px-2 text-sm text-muted-foreground sm:px-0'>
    {(
      [
        ['found', 'keyFound'],
        ['missing', 'keyMissing'],
        ['repeated', 'keyRepeated'],
      ] as const
    ).map(([dot, text]) => (
      <li key={dot} className='flex items-center gap-1.5'>
        <svg aria-hidden viewBox='-5 -5 10 10' className='size-3.5 shrink-0'>
          <ResearchTeamDot x={0} y={0} radius={3.5} dot={dot} />
        </svg>
        {RESEARCH_TEAM_TEXT[text][locale]}
      </li>
    ))}
  </ul>
)

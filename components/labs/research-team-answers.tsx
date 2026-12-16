import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { RESEARCH_TEAM_TEXT } from '@/lib/labs/research-team/constants'
import type { AnswerView, Blame, Call } from '@/lib/labs/research-team/types'

type ResearchTeamAnswersProps = {
  locale: Locale
  label: string
  answers: readonly AnswerView[]
  onAnswer: (id: Blame | Call) => void
}

/** One row, also on a phone, so the map stays in view below it. */
export const ResearchTeamAnswers = ({
  locale,
  label,
  answers,
  onAnswer,
}: ResearchTeamAnswersProps) => (
  <div
    role='group'
    aria-label={label}
    className='grid grid-cols-3 gap-2 @max-[15rem]:grid-cols-1 @xl:flex @xl:gap-3'
  >
    {answers.map(({ id, label: name, isRight, isWrong }) => (
      <Button
        key={id}
        variant='outline'
        aria-pressed={isRight || isWrong}
        className={cn(
          'relative rounded-2xl! border-foreground/40! px-1! leading-tight @xl:px-5!',
          isRight && 'border-success! bg-success/10! ring-1 ring-success',
          isWrong &&
            'border-destructive! bg-destructive/10! ring-1 ring-destructive',
        )}
        onClick={() => onAnswer(id)}
      >
        <span className='text-balance'>{name}</span>
        {isRight || isWrong ? (
          <span
            className={cn(
              'absolute -top-2.5 -right-1.5 grid size-5 animate-pop place-items-center rounded-full border border-card text-background',
              isRight ? 'bg-success' : 'bg-destructive',
            )}
          >
            {isRight ? (
              <CheckIcon className='size-3.5' />
            ) : (
              <CrossIcon className='size-3.5' />
            )}
            <span className='sr-only'>
              {RESEARCH_TEAM_TEXT[isRight ? 'right' : 'wrong'][locale]}
            </span>
          </span>
        ) : null}
      </Button>
    ))}
  </div>
)

import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { NEXT_TOKEN_TEXT } from '@/lib/labs/next-token/constants'
import type { AnswerView } from '@/lib/labs/next-token/types'

type NextTokenAnswerProps = AnswerView & { locale: Locale }

/**
 * The text so far and the word that came out last, dark like its ball. Every
 * possible sentence is there, unseen, so the buttons and the drawing stay in
 * place when one of them takes another line.
 */
export const NextTokenAnswer = ({
  label,
  prompt,
  words,
  answer,
  locale,
}: NextTokenAnswerProps) => (
  <div className='grid gap-1'>
    {label ? <p className='text-sm text-muted-foreground'>{label}</p> : null}
    <div className='grid text-lg leading-loose font-medium text-pretty'>
      <p className={cn('[grid-area:1/1]', answer !== null && 'invisible')}>
        {prompt}{' '}
        <span className='inline-block h-8 w-24 rounded-lg border-[1.5px] border-dashed border-foreground/50 align-middle'>
          <span className='sr-only'>{NEXT_TOKEN_TEXT.noAnswer[locale]}</span>
        </span>
      </p>
      {words.map((word) => (
        <p
          key={word}
          className={cn('[grid-area:1/1]', word !== answer && 'invisible')}
        >
          {prompt}{' '}
          <span className='rounded-lg border border-transparent bg-foreground box-decoration-clone px-2.5 py-1 text-background'>
            {word}
          </span>
        </p>
      ))}
    </div>
  </div>
)

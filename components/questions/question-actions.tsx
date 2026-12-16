'use client'

import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import { QUESTION_TEXT } from '@/lib/questions/constants'

type QuestionActionsProps = {
  answered: boolean
  locale: Locale
  onRetry: () => void
}

/**
 * The keys matter. Without them React turns the pressed "try again" button
 * into the submit button before the browser finishes the click.
 */
export const QuestionActions = ({
  answered,
  locale,
  onRetry,
}: QuestionActionsProps) =>
  answered ? (
    <Button key='retry' variant='outline' onClick={onRetry}>
      {QUESTION_TEXT.retry[locale]}
    </Button>
  ) : (
    <Button key='submit' type='submit' className='noscript:hidden'>
      {QUESTION_TEXT.submit[locale]}
    </Button>
  )

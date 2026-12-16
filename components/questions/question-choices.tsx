'use client'

import { RichText } from '@/components/lesson/rich-text'
import { Checkbox } from '@/components/ui/checkbox'
import { Radio, RadioGroup } from '@/components/ui/radio'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { QUESTION_TEXT } from '@/lib/questions/constants'
import type { ShownQuestion } from '@/lib/questions/types'
import {
  choicesNeeded,
  promptId,
  shuffledOptions,
  toggleChoice,
} from '@/lib/questions/utils'

type QuestionChoicesProps = {
  question: ShownQuestion
  chosen: string[]
  /** The last option needed brings the result, which the count says first. */
  isInstant: boolean
  locale: Locale
  onChoose: (optionIds: string[]) => void
}

/** Options the reader can change until the answer is complete or submitted. */
export const QuestionChoices = ({
  question,
  chosen,
  isInstant,
  locale,
  onChoose,
}: QuestionChoicesProps) => {
  const labelId = promptId(question.id)
  const helpId = `${labelId}-help`
  const isSingle = question.type === 'single'
  const needed = choicesNeeded(question)
  const extra = chosen.length - needed
  const rows = shuffledOptions(question).map((option) => (
    <label
      key={option.id}
      className='relative flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 leading-relaxed hover:bg-accent has-data-checked:border-signal has-data-checked:bg-signal/8'
    >
      <span className='flex h-[1lh] items-center'>
        {isSingle ? (
          <Radio value={option.id} />
        ) : (
          <Checkbox
            checked={chosen.includes(option.id)}
            onCheckedChange={(on) =>
              onChoose(toggleChoice(chosen, option.id, on))
            }
          />
        )}
      </span>
      <span className='min-w-0 text-pretty'>
        <RichText text={option.text} terms={[]} sources={[]} locale={locale} />
      </span>
    </label>
  ))

  return isSingle ? (
    <RadioGroup
      aria-labelledby={labelId}
      value={chosen[0] ?? null}
      onValueChange={(next) => onChoose(next === null ? [] : [next])}
      className='grid gap-2'
    >
      {rows}
    </RadioGroup>
  ) : (
    <fieldset
      aria-labelledby={labelId}
      aria-describedby={helpId}
      className='grid min-w-0 gap-2'
    >
      <p id={helpId} className='mb-1 tabular-nums'>
        {isInstant ? `${QUESTION_TEXT.lastAnswers[locale]} ` : null}
        {fillText(QUESTION_TEXT.chosenCount[locale], {
          needed,
          chosen: chosen.length,
        })}
        {extra > 0 ? '. ' : null}
        <span aria-live='polite' className='font-semibold'>
          {extra > 0
            ? fillText(QUESTION_TEXT.tooMany[locale], { extra })
            : null}
        </span>
      </p>
      {rows}
    </fieldset>
  )
}

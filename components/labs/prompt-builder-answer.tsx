import type { Transition } from 'motion/react'

import { PromptBuilderGone } from '@/components/labs/prompt-builder-gone'
import { PromptBuilderLine } from '@/components/labs/prompt-builder-line'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { PROMPT_BUILDER_TEXT } from '@/lib/labs/prompt-builder/constants'
import type { AnswerLine, PieceView } from '@/lib/labs/prompt-builder/types'

type PromptBuilderAnswerProps = {
  locale: Locale
  lines: AnswerLine[] | null
  /** The text of the lines that the last action took out. */
  gone: string[]
  /** What to say while there is none. */
  noAnswer: string
  pieces: PieceView[]
  transition: Transition
  glow: Transition
  onAskAgain: () => void
}

/** The answer as a sheet, where every line says where it came from. */
export const PromptBuilderAnswer = ({
  locale,
  lines,
  gone,
  noAnswer,
  pieces,
  transition,
  glow,
  onAskAgain,
}: PromptBuilderAnswerProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-2'>
    <div className='flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2 pl-6 @2xl:pl-0'>
      <h4 className='font-semibold'>
        {pick(PROMPT_BUILDER_TEXT.answer, locale)}
      </h4>
      <Button
        variant='outline'
        disabled={!lines}
        focusableWhenDisabled
        onClick={onAskAgain}
      >
        {pick(PROMPT_BUILDER_TEXT.askAgain, locale)}
      </Button>
    </div>
    {lines ? (
      <div className='ml-6 rounded-2xl border border-foreground/50 bg-card py-2 @2xl:ml-0'>
        <ol>
          {lines.map((line) => (
            <PromptBuilderLine
              key={line.id}
              locale={locale}
              line={line}
              sources={pieces.filter(({ id }) => line.from.includes(id))}
              transition={transition}
              glow={glow}
            />
          ))}
        </ol>
        {gone.map((text) => (
          <PromptBuilderGone key={text} locale={locale} text={text} />
        ))}
      </div>
    ) : (
      <p className='ml-6 grid min-h-36 place-items-center rounded-2xl border border-dashed border-foreground/50 px-6 text-center text-balance @2xl:ml-0'>
        {noAnswer}
      </p>
    )}
  </div>
)

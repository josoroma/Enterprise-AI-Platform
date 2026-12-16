import { motion, type Transition } from 'motion/react'

import { PromptBuilderMark } from '@/components/labs/prompt-builder-mark'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { PROMPT_BUILDER_TEXT } from '@/lib/labs/prompt-builder/constants'
import type { AnswerLine, PieceView } from '@/lib/labs/prompt-builder/types'
import { describeOrigin } from '@/lib/labs/prompt-builder/utils'

type PromptBuilderLineProps = {
  locale: Locale
  line: AnswerLine
  sources: PieceView[]
  transition: Transition
  glow: Transition
}

export const PromptBuilderLine = ({
  locale,
  line: { id, number, text, mark, status },
  sources,
  transition,
  glow,
}: PromptBuilderLineProps) => {
  const origin = (parts: string[]) => describeOrigin(mark, parts, locale)
  return (
    <li className='relative py-2 pr-3 pl-5'>
      {status ? (
        <motion.span
          key={`glow ${text}`}
          aria-hidden
          initial={{ opacity: 0.2 }}
          animate={{ opacity: 0 }}
          transition={glow}
          className='absolute inset-0 bg-signal'
        />
      ) : null}
      <PromptBuilderMark id={id} mark={mark} isTied={sources.length > 0} />
      <p className='relative flex min-h-6 flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-snug text-muted-foreground'>
        <span>
          {fillText(pick(PROMPT_BUILDER_TEXT.line, locale), { n: number })} ·{' '}
          <span className='font-medium text-foreground'>
            {sources.length > 0 ? (
              <>
                <span aria-hidden>
                  {origin(sources.map(({ letter }) => letter))}
                </span>
                <span className='sr-only'>
                  {origin(sources.map(({ label }) => label))}
                </span>
              </>
            ) : (
              origin([])
            )}
          </span>
        </span>
        {status ? (
          <span className='rounded-full border border-signal px-2 text-xs leading-5 font-medium text-signal'>
            {pick(PROMPT_BUILDER_TEXT[status], locale)}
          </span>
        ) : null}
      </p>
      <motion.p
        key={text}
        initial={status ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={transition}
        className='relative mt-0.5 leading-relaxed'
      >
        {text}
      </motion.p>
    </li>
  )
}

import { CrossIcon } from '@/components/ui/cross-icon'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { PROMPT_BUILDER_TEXT } from '@/lib/labs/prompt-builder/constants'
import type { Version } from '@/lib/labs/prompt-builder/types'

type PromptBuilderTextProps = {
  locale: Locale
  /** The piece. */
  label: string
  versions: Version[]
}

/** What a piece says, which nobody can judge by its name alone. */
export const PromptBuilderText = ({
  locale,
  label,
  versions,
}: PromptBuilderTextProps) => (
  <Popover>
    <PopoverTrigger
      aria-label={fillText(pick(PROMPT_BUILDER_TEXT.readPiece, locale), {
        piece: label,
      })}
      className='min-h-11 min-w-11 shrink-0 cursor-pointer rounded-xl px-1 text-sm underline decoration-signal decoration-dotted decoration-2 underline-offset-4 hover:decoration-solid data-open:decoration-solid'
    >
      {pick(PROMPT_BUILDER_TEXT.read, locale)}
    </PopoverTrigger>
    <PopoverContent initialFocus='content' className='w-80'>
      <div className='flex items-start justify-between gap-2'>
        <PopoverTitle className='text-base leading-snug font-semibold'>
          {label}
        </PopoverTitle>
        <PopoverClose
          aria-label={pick(PROMPT_BUILDER_TEXT.close, locale)}
          className='-mt-3 -mr-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-accent'
        >
          <CrossIcon className='size-4' />
        </PopoverClose>
      </div>
      {versions.map(({ id, label: name, text, tokens }) => (
        <div key={id} className='mt-2'>
          <p className='text-muted-foreground'>
            {versions.length > 1
              ? fillText(pick(PROMPT_BUILDER_TEXT.withTokens, locale), {
                  piece: name,
                  tokens,
                })
              : tokens}
          </p>
          <p className='text-pretty'>{text}</p>
        </div>
      ))}
    </PopoverContent>
  </Popover>
)

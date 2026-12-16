import { CrossIcon } from '@/components/ui/cross-icon'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import type { Term } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import type { Locale } from '@/lib/i18n/types'
import { LESSON_TEXT } from '@/lib/lesson/constants'

type TermPopoverProps = {
  term: Term
  /** The word as the sentence writes it. */
  shown: string
  locale: Locale
}

/** Spans throughout: the panel opens in place, inside the paragraph. */
export const TermPopover = ({ term, shown, locale }: TermPopoverProps) => {
  const other: Locale = locale === 'es' ? 'en' : 'es'
  return (
    <Popover>
      <PopoverTrigger
        // A span wraps with its sentence. Browsers never break a button.
        render={<span role='button' tabIndex={0} />}
        className='relative cursor-pointer rounded-sm box-decoration-clone py-[0.8rem] underline decoration-signal decoration-dotted decoration-2 underline-offset-4 hover:decoration-solid data-open:decoration-solid'
      >
        {shown}
      </PopoverTrigger>
      <PopoverContent
        render={<span />}
        initialFocus='content'
        className='font-normal tracking-normal'
      >
        <span className='flex items-start justify-between gap-2'>
          <PopoverTitle
            render={<span />}
            className='text-base leading-snug font-semibold'
          >
            {term.term[locale]}
          </PopoverTitle>
          <PopoverClose
            aria-label={LESSON_TEXT.close[locale]}
            className='-mt-3 -mr-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-accent'
          >
            <CrossIcon className='size-4' />
          </PopoverClose>
        </span>
        {term.term[other] === term.term[locale] ? null : (
          <span className='block text-muted-foreground'>
            {LESSON_TEXT.translation[locale]}:{' '}
            <span lang={other}>{term.term[other]}</span>
          </span>
        )}
        <PopoverDescription render={<span />} className='mt-2 block'>
          {plainText(term.definition[locale])}
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}

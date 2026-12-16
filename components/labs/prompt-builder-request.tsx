import { PromptBuilderPiece } from '@/components/labs/prompt-builder-piece'
import { PromptBuilderPort } from '@/components/labs/prompt-builder-port'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { PROMPT_BUILDER_TEXT } from '@/lib/labs/prompt-builder/constants'
import type { PromptBuilderView } from '@/lib/labs/prompt-builder/types'

type PromptBuilderRequestProps = Pick<
  PromptBuilderView,
  'request' | 'pieces' | 'total'
> & { locale: Locale }

/** What the model receives, as a stack of blocks the reader fills. */
export const PromptBuilderRequest = ({
  locale,
  request: { letter, label, text, size },
  pieces,
  total,
}: PromptBuilderRequestProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-2'>
    <div className='flex min-h-11 flex-wrap items-center justify-between gap-x-4 pl-6 @2xl:pl-0'>
      <h4 className='font-semibold'>
        {pick(PROMPT_BUILDER_TEXT.request, locale)}
      </h4>
      <p className='font-mono text-sm tabular-nums'>{total}</p>
    </div>
    <ul className='ml-6 grid grid-cols-[minmax(0,1fr)] gap-2 @2xl:ml-0'>
      <li className='relative rounded-2xl border border-foreground/50 bg-secondary py-3 pr-4 pl-5 text-sm leading-snug text-secondary-foreground @2xl:pr-6 @2xl:pl-4'>
        <PromptBuilderPort letter={letter} look='request' />
        <p className='font-medium'>
          {label} ({size})
        </p>
        <p className='mt-1 text-pretty'>{text}</p>
      </li>
      {pieces.map((piece) => (
        <PromptBuilderPiece key={piece.id} locale={locale} piece={piece} />
      ))}
    </ul>
  </div>
)

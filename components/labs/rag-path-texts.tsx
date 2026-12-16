import { RagPathChunks } from '@/components/labs/rag-path-chunks'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { RAG_PATH_TEXT, STEP } from '@/lib/labs/rag-path/constants'
import type { RagPathView } from '@/lib/labs/rag-path/types'

type RagPathTextsProps = { locale: Locale } & Pick<
  RagPathView,
  'step' | 'chunks'
>

/** What the model reads, and what it never sees one press away. */
export const RagPathTexts = ({
  locale,
  step,
  chunks: { sent, others },
}: RagPathTextsProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-3'>
    <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm'>
      <h4 className='font-medium'>{pick(RAG_PATH_TEXT.reads, locale)}</h4>
      {sent.some(({ sentences }) => sentences.some(({ isUsed }) => isUsed)) ? (
        <p className='text-muted-foreground'>
          {pick(RAG_PATH_TEXT.underlined, locale)}
        </p>
      ) : null}
    </div>
    {step >= STEP.prompt ? (
      <RagPathChunks chunks={sent} isSent />
    ) : (
      <p className='text-sm leading-snug text-muted-foreground'>
        {pick(RAG_PATH_TEXT.readsNothing, locale)}
      </p>
    )}
    {others.length > 0 ? (
      <details>
        <summary className='w-fit cursor-pointer py-3 text-sm font-medium text-signal'>
          {fillText(
            pick(
              RAG_PATH_TEXT[step >= STEP.prompt ? 'leftOut' : 'allChunks'],
              locale,
            ),
            { n: formatNumber(others.length, locale) },
          )}
        </summary>
        <div className='pt-2'>
          <RagPathChunks chunks={others} isSent={false} />
        </div>
      </details>
    ) : null}
  </div>
)

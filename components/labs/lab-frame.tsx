import { ScriptNotice } from '@/components/layout/script-notice'
import { FlaskIcon } from '@/components/ui/flask-icon'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabFrameProps } from '@/lib/labs/types'

export const LabFrame = ({
  locale,
  title,
  task,
  question,
  children,
  controls,
  reading,
  simulated,
}: LabFrameProps) => (
  <section
    // Not a landmark: a lesson can have the same lab twice.
    role='group'
    aria-label={`${LAB_TEXT.kind[locale]}: ${title}`}
    className='overflow-hidden rounded-3xl border bg-card text-card-foreground'
  >
    <header className='grid gap-1.5 px-5 pt-5 sm:px-7 sm:pt-6'>
      <p className='flex items-center gap-2 text-sm font-medium text-signal'>
        <FlaskIcon className='size-4' />
        {LAB_TEXT.kind[locale]}
      </p>
      <h3 className='text-xl font-semibold text-balance wrap-anywhere'>
        {title}
      </h3>
      <p className='max-w-[62ch] leading-relaxed text-pretty'>{task}</p>
      <ScriptNotice locale={locale} />
    </header>
    {question ? (
      <div className='grid grid-cols-[minmax(0,1fr)] gap-4 px-5 pt-5 sm:px-7'>
        {question}
      </div>
    ) : null}
    <div className='px-3 py-5 sm:px-7'>{children}</div>
    {controls ? (
      <div className='grid grid-cols-[minmax(0,1fr)] gap-5 border-t px-5 py-5 sm:px-7'>
        {controls}
      </div>
    ) : null}
    <div className='border-t bg-signal/8 px-5 py-4 sm:px-7'>
      <p className='text-sm font-medium'>{LAB_TEXT.reading[locale]}</p>
      <p
        aria-live='polite'
        className='mt-1 max-w-[68ch] leading-relaxed text-pretty'
      >
        {reading}
      </p>
    </div>
    {simulated ? (
      <p className='border-t px-5 py-3 text-sm leading-relaxed text-pretty text-muted-foreground sm:px-7'>
        <strong className='font-semibold text-foreground'>
          {LAB_TEXT.simulated[locale]}
        </strong>{' '}
        {simulated}
      </p>
    ) : null}
  </section>
)

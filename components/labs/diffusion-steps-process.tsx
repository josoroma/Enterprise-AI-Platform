import { DiffusionStepsPicture } from '@/components/labs/diffusion-steps-picture'
import type { DiffusionStepsProcessProps } from '@/lib/labs/diffusion-steps/types'

/** The picture at this step, the noise left in it and how it got here. */
export const DiffusionStepsProcess = ({
  inks,
  left,
  moments,
  description,
}: DiffusionStepsProcessProps) => (
  <div role='img' aria-label={description} className='grid content-start gap-3'>
    <DiffusionStepsPicture inks={inks} className='rounded-xl' />
    <div className='grid gap-1.5'>
      <div className='flex flex-wrap items-baseline justify-between gap-x-4 text-sm'>
        <span className='font-medium'>{left.label}</span>
        <span className='font-mono tabular-nums'>{left.display}</span>
      </div>
      <div className='h-1.5 rounded-full bg-foreground/15 outline-1 outline-transparent'>
        <div
          style={{ width: `${left.share * 100}%` }}
          className='h-full rounded-full bg-foreground forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none'
        />
      </div>
    </div>
    {/* Five in a row, or fewer and larger ones when the text is large. */}
    <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,2.75rem),1fr))] gap-1 @min-[18rem]:gap-2'>
      {moments.map(({ id, label, inks: moment }) => (
        <div key={id} className='grid content-start gap-1'>
          <DiffusionStepsPicture inks={moment} className='rounded-md' />
          <span className='text-center text-xs wrap-normal tabular-nums'>
            {label}
          </span>
        </div>
      ))}
    </div>
  </div>
)

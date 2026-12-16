import { InferenceModesSwatch } from '@/components/labs/inference-modes-swatch'

type InferenceModesLegendProps = {
  working: string
  idle: string
  /** What the number of each row means. */
  note: string
}

/** What the two tones of each day mean, and its number. */
export const InferenceModesLegend = ({
  working,
  idle,
  note,
}: InferenceModesLegendProps) => (
  <div className='grid gap-1.5 pt-4 text-sm'>
    <ul className='flex flex-wrap gap-x-4 gap-y-1'>
      <li className='flex gap-1.5'>
        <InferenceModesSwatch kind='work' />
        {working}
      </li>
      <li className='flex gap-1.5'>
        <InferenceModesSwatch kind='start' />
        {idle}
      </li>
    </ul>
    <p className='leading-relaxed text-pretty text-muted-foreground'>{note}</p>
  </div>
)

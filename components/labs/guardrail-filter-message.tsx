import { GuardrailFilterLook } from '@/components/labs/guardrail-filter-look'
import type { MessageView } from '@/lib/labs/guardrail-filter/types'

/**
 * The open message in full. It has room for whatever it says at other
 * settings: if it grew, the controls under it would move away from the finger.
 */
export const GuardrailFilterMessage = ({
  number,
  from,
  note,
  look,
  others,
}: MessageView) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-1.5 rounded-2xl border border-signal bg-signal/8 px-[min(1rem,5vw)] py-3'>
    <p className='flex flex-wrap items-center gap-x-2 text-sm'>
      <span
        aria-hidden
        className='grid size-6 shrink-0 place-items-center rounded-full border border-transparent bg-signal font-mono text-background'
      >
        {number}
      </span>
      {from}
    </p>
    <div className='grid grid-cols-[minmax(0,1fr)]'>
      <GuardrailFilterLook {...look} note={note} />
      {others.map((other) => (
        <GuardrailFilterLook
          key={other.status}
          {...other}
          note={note}
          isHidden
        />
      ))}
    </div>
  </div>
)

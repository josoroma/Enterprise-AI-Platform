import { SortingTrayMark } from '@/components/labs/sorting-tray-mark'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { TrayReading } from '@/lib/labs/sorting-tray/types'

type SortingTrayReadingProps = {
  reading: TrayReading
  /** Leaves out what the tray already shows, for the copy next to the card. */
  isShort?: boolean
}

export const SortingTrayReading = ({
  reading: { mark, lead, body, more },
  isShort = false,
}: SortingTrayReadingProps) => (
  <>
    {mark === 'right' ? (
      <CheckIcon className='mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-success' />
    ) : null}
    {mark === 'wrong' ? (
      <CrossIcon className='mr-1 -ml-0.5 inline-block size-5 align-[-0.25em] text-destructive' />
    ) : null}
    {mark === 'deeper' ? (
      <svg
        aria-hidden
        viewBox='-12 -12 24 24'
        className='mr-1 -ml-0.5 inline-block size-5 align-[-0.25em]'
      >
        <SortingTrayMark tone='deeper' x={0} y={0} />
      </svg>
    ) : null}
    {lead ? <strong className='font-semibold'>{lead} </strong> : null}
    {body}
    {more && !isShort ? ` ${more}` : null}
  </>
)

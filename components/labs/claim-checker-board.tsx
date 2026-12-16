import { ClaimCheckerClaims } from '@/components/labs/claim-checker-claims'
import { ClaimCheckerNote } from '@/components/labs/claim-checker-note'
import { ClaimCheckerThreads } from '@/components/labs/claim-checker-threads'
import type { Locale } from '@/lib/i18n/types'
import { CLAIM_CHECKER_TEXT } from '@/lib/labs/claim-checker/constants'
import type { ClaimCheckerView, Places } from '@/lib/labs/claim-checker/types'

type ClaimCheckerBoardProps = Pick<
  ClaimCheckerView,
  'claims' | 'current' | 'notes' | 'threads' | 'picture'
> & {
  locale: Locale
  places: Places | null
  isStill: boolean
  attach: (board: HTMLElement | null) => void
  onClaimChange: (id: string) => void
  onNoteChange: (id: string) => void
}

/**
 * The answer on one side and the notes on the other, with a thread for each
 * claim that was checked. A phone keeps only the numbers of the claims. Under
 * 13rem, a phone with large browser text, the marks shrink to leave the notes
 * room for their words.
 */
export const ClaimCheckerBoard = ({
  locale,
  claims,
  current,
  notes,
  threads,
  places,
  picture,
  isStill,
  attach,
  onClaimChange,
  onNoteChange,
}: ClaimCheckerBoardProps) => (
  <div
    ref={attach}
    className='relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-10 gap-y-2 pr-2 sm:pr-0 @max-[13rem]:grid-cols-[max(1.5rem,44px)_minmax(0,1fr)] @max-[13rem]:gap-x-3.5 @max-[13rem]:pr-0 @xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] @xl:gap-x-20'
  >
    <ClaimCheckerThreads
      threads={threads}
      places={places}
      picture={picture}
      isStill={isStill}
    />
    <h4 className='invisible font-semibold @xl:visible'>
      <span className='sr-only @xl:not-sr-only'>
        {CLAIM_CHECKER_TEXT.answer[locale]}
      </span>
    </h4>
    <h4 className='font-semibold'>{CLAIM_CHECKER_TEXT.notes[locale]}</h4>
    <ClaimCheckerClaims
      locale={locale}
      claims={claims}
      current={current}
      onClaimChange={onClaimChange}
    />
    <ul className='grid grid-cols-[minmax(0,1fr)] content-start gap-2 @xl:gap-3'>
      {notes.map((note) => (
        <ClaimCheckerNote
          key={note.id}
          locale={locale}
          note={note}
          isStill={isStill}
          onChoose={onNoteChange}
        />
      ))}
    </ul>
  </div>
)

import type { Verdict } from '@/lib/labs/claim-checker/types'

type ClaimCheckerGlyphProps = { verdict: Verdict }

/** The thread each answer draws on the board, in small. */
export const ClaimCheckerGlyph = ({ verdict }: ClaimCheckerGlyphProps) => (
  <svg
    aria-hidden
    viewBox='0 0 44 16'
    strokeLinecap='round'
    strokeLinejoin='round'
    className='h-4 w-11 shrink-0 fill-none stroke-2'
  >
    {verdict === 'not-found' ? (
      <path
        d='M17 5C26 5 34 5 34 9S26 13 27 9'
        className='stroke-foreground/80'
      />
    ) : (
      <path
        d='M9 8H35'
        className={
          verdict === 'supported' ? 'stroke-signal' : 'stroke-destructive'
        }
      />
    )}
    {verdict === 'contradicted' ? (
      <path
        d='M18 4l8 8M26 4l-8 8'
        className='stroke-destructive stroke-[2.5]'
      />
    ) : null}
    <circle
      cx={verdict === 'not-found' ? 13.5 : 5.5}
      cy={verdict === 'not-found' ? 5 : 8}
      r={3.5}
      className='stroke-foreground stroke-[1.5]'
    />
    {verdict === 'not-found' ? null : (
      <circle cx={38.5} cy={8} r={4} className='fill-foreground' />
    )}
  </svg>
)

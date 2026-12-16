import { BoundaryTrainerShape } from '@/components/labs/boundary-trainer-shape'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { BOUNDARY_TRAINER_TEXT } from '@/lib/labs/boundary-trainer/constants'
import type { Score } from '@/lib/labs/boundary-trainer/types'

type BoundaryTrainerScoresProps = { scores: Score[]; locale: Locale }

export const BoundaryTrainerScores = ({
  scores,
  locale,
}: BoundaryTrainerScoresProps) => (
  <dl className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,6.5rem),1fr))] gap-4'>
    {scores.map(({ kind, name, right, total }) => (
      <div key={kind} className='row-span-2 grid grid-rows-subgrid gap-1'>
        <dt className='flex items-center gap-2 text-sm leading-snug'>
          <svg aria-hidden viewBox='-8 -8 30 16' className='h-4 w-7.5 shrink-0'>
            <BoundaryTrainerShape kind={kind} yes radius={6} />
            <g transform='translate(15 0)'>
              <BoundaryTrainerShape kind={kind} yes={false} radius={6} />
            </g>
          </svg>
          {name}
        </dt>
        <dd className='text-lg leading-6'>
          {right === null ? (
            <span className='text-muted-foreground'>
              {BOUNDARY_TRAINER_TEXT.untried[locale]}
            </span>
          ) : (
            <>
              <span className='font-semibold whitespace-nowrap tabular-nums'>
                {fillText(BOUNDARY_TRAINER_TEXT.count[locale], {
                  right,
                  total,
                })}
              </span>{' '}
              <span className='text-sm'>
                {BOUNDARY_TRAINER_TEXT.right[locale]}
              </span>
            </>
          )}
        </dd>
      </div>
    ))}
  </dl>
)

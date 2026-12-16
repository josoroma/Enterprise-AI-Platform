import { BoundaryTrainerShape } from '@/components/labs/boundary-trainer-shape'
import type { Locale } from '@/lib/i18n/types'
import { BOUNDARY_TRAINER_TEXT } from '@/lib/labs/boundary-trainer/constants'

type BoundaryTrainerKeyProps = {
  locale: Locale
  /** The reader can change labels, so a changed one can be on the drawing. */
  hasLabels: boolean
}

/** What the marks of the drawing mean, besides the groups beside their count. */
export const BoundaryTrainerKey = ({
  locale,
  hasLabels,
}: BoundaryTrainerKeyProps) => {
  const items = [
    {
      name: BOUNDARY_TRAINER_TEXT.wrongSide[locale],
      mark: (
        <>
          <circle
            r={9}
            className='fill-none stroke-destructive stroke-[1.75]'
          />
          <BoundaryTrainerShape kind='example' yes radius={5.75} isWrong />
        </>
      ),
    },
    {
      name: BOUNDARY_TRAINER_TEXT.mover[locale],
      mark: <path d='M-9 8 9 -8' className='stroke-destructive stroke-[1.5]' />,
    },
    {
      name: BOUNDARY_TRAINER_TEXT.trail[locale],
      mark: (
        <path
          d='M-10 8 10 -8'
          className='stroke-foreground/70 stroke-[1.25] [stroke-dasharray:4_3]'
        />
      ),
    },
    ...(hasLabels
      ? [
          {
            name: BOUNDARY_TRAINER_TEXT.relabeled[locale],
            mark: (
              <>
                <BoundaryTrainerShape kind='example' yes radius={6.5} />
                <g transform='translate(5 -5)'>
                  <BoundaryTrainerShape
                    kind='example'
                    yes={false}
                    radius={4.75}
                  />
                </g>
              </>
            ),
          },
        ]
      : []),
  ]
  return (
    <ul className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,max(6.5rem,40%)),auto))] justify-start gap-x-3.5 gap-y-1.5 text-sm leading-snug @2xl/lab:grid-cols-1'>
      {items.map(({ name, mark }) => (
        <li key={name} className='flex items-center gap-1.5'>
          <svg aria-hidden viewBox='-11 -11 22 22' className='size-5 shrink-0'>
            {mark}
          </svg>
          {name}
        </li>
      ))}
    </ul>
  )
}

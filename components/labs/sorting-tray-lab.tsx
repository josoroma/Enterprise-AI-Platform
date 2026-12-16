'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { SortingTrayDrawing } from '@/components/labs/sorting-tray-drawing'
import { SortingTrayGhost } from '@/components/labs/sorting-tray-ghost'
import { SortingTrayHand } from '@/components/labs/sorting-tray-hand'
import { SortingTrayReading } from '@/components/labs/sorting-tray-reading'
import { Button } from '@/components/ui/button'
import { useSortingTrayLab } from '@/hooks/use-sorting-tray-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import { SORTING_TRAY_TEXT } from '@/lib/labs/sorting-tray/constants'
import type { LabProps } from '@/lib/labs/types'

export const SortingTrayLab = ({ spec, locale }: LabProps<'sorting-tray'>) => {
  const {
    narrow,
    wide,
    drawing,
    drag,
    hand,
    reading,
    goal,
    isFresh,
    attachHand,
    onHandPointerDown,
    onLater,
    onRestart,
  } = useSortingTrayLab({ spec, locale })

  return (
    <LabFrame
      locale={locale}
      title={SORTING_TRAY_TEXT.title[locale]}
      task={spec.task[locale]}
      question={
        <div className='@container grid grid-cols-[minmax(0,1fr)] gap-2.5'>
          <SortingTrayHand
            locale={locale}
            hand={hand}
            texts={spec.cards.map(({ text }) => text[locale])}
            isDragged={drag !== null}
            attach={attachHand}
            onPointerDown={onHandPointerDown}
            onLater={onLater}
          />
          {/* A phone shows the answer next to the card it is about. The same
              words are below the tray, where they are announced. */}
          <div
            aria-hidden
            className='min-h-16 text-[0.9375rem] leading-[1.4] text-pretty @xl:hidden'
          >
            <SortingTrayReading reading={reading} isShort />
          </div>
        </div>
      }
      reading={<SortingTrayReading reading={reading} />}
      controls={
        <div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3'>
          <LabGoal {...goal} locale={locale} />
          <Button
            variant='outline'
            disabled={isFresh}
            focusableWhenDisabled
            onClick={onRestart}
          >
            {LAB_TEXT.restart[locale]}
          </Button>
        </div>
      }
    >
      {/* CSS picks the drawing, so the static page is right before scripts. */}
      <div className='@container'>
        <SortingTrayDrawing
          {...drawing}
          tray={narrow}
          className='mx-auto max-w-md @xl:hidden'
        />
        <SortingTrayDrawing
          {...drawing}
          tray={wide}
          className='hidden @xl:block'
        />
      </div>
      {drag && hand ? <SortingTrayGhost drag={drag} hand={hand} /> : null}
    </LabFrame>
  )
}

'use client'

import type { ReactNode } from 'react'

import { ExamMarks } from '@/components/exam/exam-marks'
import { ItemMark } from '@/components/exam/item-mark'
import { Toolbar, ToolbarButton } from '@/components/ui/toolbar'
import { EXAM_TEXT } from '@/lib/exam/constants'
import type { ItemState, MapItem } from '@/lib/exam/types'
import { itemName } from '@/lib/exam/utils'
import type { Locale } from '@/lib/i18n/types'
import type { ExamAttempt } from '@/lib/progress/schema'

type ExamMapProps = {
  items: MapItem[]
  counts: Record<ItemState | 'flagged', number>
  feedback: ExamAttempt['feedback']
  currentId: string
  locale: Locale
  children: ReactNode
  onGo: (index: number) => void
}

/** Every question of the exam, with its state, to go straight to it. */
export const ExamMap = ({
  items,
  counts,
  feedback,
  currentId,
  locale,
  children,
  onGo,
}: ExamMapProps) => (
  <section aria-labelledby='exam-map-title'>
    <h2 id='exam-map-title' className='mb-4 text-lg font-semibold'>
      {EXAM_TEXT.map[locale]}
    </h2>
    <Toolbar aria-label={EXAM_TEXT.map[locale]} current={currentId}>
      {items.map((item, index) => (
        <ToolbarButton
          key={item.id}
          aria-label={itemName(item, locale)}
          value={item.id}
          onClick={() => onGo(index)}
        >
          {item.number}
          {item.state === 'empty' && !item.flagged ? null : (
            <span className='flex h-3.5 items-center'>
              <ItemMark mark={item.state} />
              {item.flagged ? <ItemMark mark='flagged' /> : null}
            </span>
          )}
        </ToolbarButton>
      ))}
    </Toolbar>
    <ExamMarks counts={counts} feedback={feedback} locale={locale} />
    {children}
  </section>
)

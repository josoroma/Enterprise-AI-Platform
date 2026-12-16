'use client'

import Link from 'next/link'

import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { Button } from '@/components/ui/button'
import { useExamOffer } from '@/hooks/use-exam-offer'
import { EXAM_OFFER_TEXT } from '@/lib/course/constants'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { share } from '@/lib/progress/utils'

type ExamOfferProps = {
  courseId: string
  title: string
  path: string
  total: number
  locale: Locale
}

/** The practice exam on the page of its course, after the modules. */
export const ExamOffer = ({
  courseId,
  title,
  path,
  total,
  locale,
}: ExamOfferProps) => {
  const { stage, best } = useExamOffer(courseId)
  return (
    <section
      aria-labelledby='exam-title'
      className='grid grid-cols-1 items-center gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_auto] lg:justify-between'
    >
      <div>
        <h2 id='exam-title' className='text-3xl font-semibold tracking-tight'>
          {title}
        </h2>
        <p className='mt-4 max-w-[62ch] text-lg leading-relaxed text-pretty'>
          {fillText(EXAM_OFFER_TEXT.summary[locale], { total })}
        </p>
        {best || stage === 'run' ? (
          <p className='mt-3 leading-relaxed font-medium tabular-nums'>
            {stage === 'run' ? `${EXAM_OFFER_TEXT.open[locale]} ` : null}
            {best
              ? fillText(EXAM_OFFER_TEXT.best[locale], {
                  right: best.right,
                  total: best.total,
                  percent: formatPercent(share(best)),
                })
              : null}
          </p>
        ) : null}
      </div>
      <Button
        size='lg'
        className='justify-self-start'
        render={<Link href={path} prefetch={false} />}
      >
        {EXAM_OFFER_TEXT[stage][locale]}
        <ArrowRightIcon className='size-5' />
      </Button>
    </section>
  )
}

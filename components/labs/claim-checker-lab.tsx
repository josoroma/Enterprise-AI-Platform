'use client'

import { ClaimCheckerBoard } from '@/components/labs/claim-checker-board'
import { ClaimCheckerPrompt } from '@/components/labs/claim-checker-prompt'
import { ClaimCheckerScores } from '@/components/labs/claim-checker-scores'
import { ClaimCheckerStepper } from '@/components/labs/claim-checker-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { useClaimCheckerLab } from '@/hooks/use-claim-checker-lab'
import { cn } from '@/lib/design/cn'
import { CLAIM_CHECKER_TEXT } from '@/lib/labs/claim-checker/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabProps } from '@/lib/labs/types'

export const ClaimCheckerLab = ({
  spec,
  locale,
}: LabProps<'claim-checker'>) => {
  const { view, places, isStill, attachBoard, onClaimChange, ...on } =
    useClaimCheckerLab({ spec, locale })
  const { scores } = view
  const prompt = (
    <ClaimCheckerPrompt
      {...view.prompt}
      locale={locale}
      onVerdictChange={on.onVerdictChange}
      onEditChange={on.onEditChange}
      onNext={on.onNext}
    />
  )
  return (
    <LabFrame
      locale={locale}
      title={CLAIM_CHECKER_TEXT.title[locale]}
      task={view.task}
      question={
        <div className='@container'>
          <div className='grid grid-cols-[minmax(0,1fr)] gap-4'>
            <p className='max-w-[68ch] leading-relaxed text-pretty'>
              <span className='text-muted-foreground'>
                {CLAIM_CHECKER_TEXT.request[locale]}
              </span>{' '}
              {view.request}
            </p>
            {/* A wide lab has the claims in full on the sheet, and once there
                are scores it also asks about them there. */}
            <div
              data-claim
              className={cn(
                'grid grid-cols-[minmax(0,1fr)] gap-4',
                scores && '@xl:hidden',
              )}
            >
              <div className='@xl:hidden'>
                <ClaimCheckerStepper
                  {...view.stepper}
                  locale={locale}
                  onClaimChange={onClaimChange}
                />
              </div>
              {prompt}
            </div>
          </div>
        </div>
      }
      controls={
        <>
          <LabGoal {...view.goal} locale={locale} />
          {view.canRestart ? (
            <Button
              variant='outline'
              className='justify-self-start'
              onClick={on.onRestart}
            >
              {LAB_TEXT.restart[locale]}
            </Button>
          ) : null}
        </>
      }
      reading={view.reading}
      simulated={view.simulated}
    >
      <div className='@container'>
        <div className='grid grid-cols-[minmax(0,1fr)] gap-6'>
          {scores ? (
            <>
              <ClaimCheckerScores
                {...scores}
                locale={locale}
                isStill={isStill}
                onThresholdChange={on.onThresholdChange}
              />
              <div data-claim className='hidden @xl:block'>
                {prompt}
              </div>
            </>
          ) : null}
          <ClaimCheckerBoard
            locale={locale}
            claims={view.claims}
            current={view.current}
            notes={view.notes}
            threads={view.threads}
            picture={view.picture}
            places={places}
            isStill={isStill}
            attach={attachBoard}
            onClaimChange={onClaimChange}
            onNoteChange={on.onNoteChange}
          />
        </div>
      </div>
    </LabFrame>
  )
}

'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { ConfigScopeDrawing } from '@/components/labs/config-scope-drawing'
import { ConfigScopeLegend } from '@/components/labs/config-scope-legend'
import { ConfigScopeVerdict } from '@/components/labs/config-scope-verdict'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useConfigScopeLab } from '@/hooks/use-config-scope-lab'
import { pick } from '@/lib/i18n/utils'
import {
  CONFIG_SCOPE_TEXT,
  SHORT_VERDICT,
} from '@/lib/labs/config-scope/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabProps } from '@/lib/labs/types'

export const ConfigScopeLab = ({ spec, locale }: LabProps<'config-scope'>) => {
  const { boards, words, description, moves, still, ...lab } =
    useConfigScopeLab({ spec, locale })
  const drawing = { words, description, moves, still }
  return (
    <LabFrame
      locale={locale}
      title={pick(CONFIG_SCOPE_TEXT.title, locale)}
      task={pick(CONFIG_SCOPE_TEXT.task, locale)}
      question={
        <div className='@container grid grid-cols-[minmax(0,1fr)] gap-3'>
          <CaseStepper
            locale={locale}
            label={pick(CONFIG_SCOPE_TEXT.cards, locale)}
            cases={lab.cards}
            value={lab.card}
            onValueChange={lab.onCardChange}
          />
          {/* A phone shows the answer next to what the reader pressed. The
              same words are at the end, where they are announced. */}
          <p aria-hidden className={SHORT_VERDICT}>
            <ConfigScopeVerdict verdict={lab.verdict} isShort />
          </p>
        </div>
      }
      reading={<ConfigScopeVerdict verdict={lab.verdict} />}
      simulated={pick(spec.simplified, locale)}
      controls={
        <>
          {lab.paths ? (
            <div className='@container grid grid-cols-[minmax(0,1fr)] gap-3'>
              <SegmentedControl {...lab.paths} />
              <p aria-hidden className={SHORT_VERDICT}>
                <ConfigScopeVerdict verdict={lab.verdict} isShort />
              </p>
            </div>
          ) : null}
          <div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3'>
            <LabGoal {...lab.goal} locale={locale} />
            <Button
              variant='outline'
              disabled={lab.isAtStart}
              focusableWhenDisabled
              onClick={lab.onRestart}
            >
              {pick(LAB_TEXT.restart, locale)}
            </Button>
          </div>
        </>
      }
    >
      {/* CSS picks the drawing, so the static page is right before scripts. */}
      <div className='@container grid grid-cols-[minmax(0,1fr)] gap-3'>
        <ConfigScopeDrawing
          {...drawing}
          board={boards.tiny}
          className='@[18.5rem]:hidden'
        />
        <ConfigScopeDrawing
          {...drawing}
          board={boards.narrow}
          className='mx-auto hidden max-w-md @[18.5rem]:block @[38rem]:hidden'
        />
        <ConfigScopeDrawing
          {...drawing}
          board={boards.wide}
          className='hidden @[38rem]:block'
        />
        <ConfigScopeLegend items={lab.legend} />
      </div>
    </LabFrame>
  )
}

'use client'

import { GroupBalanceCrowd } from '@/components/labs/group-balance-crowd'
import { GroupBalanceFacts } from '@/components/labs/group-balance-facts'
import { GroupBalanceSwatch } from '@/components/labs/group-balance-swatch'
import { GroupBalanceTraining } from '@/components/labs/group-balance-training'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { useGroupBalanceLab } from '@/hooks/use-group-balance-lab'
import { fillText } from '@/lib/i18n/utils'
import {
  GROUP_BALANCE_TEXT as TEXT,
  PER_FIGURE,
  SHARES,
  TRAINED_WITH,
} from '@/lib/labs/group-balance/constants'
import type { LabProps } from '@/lib/labs/types'

export const GroupBalanceLab = ({
  spec,
  locale,
}: LabProps<'group-balance'>) => {
  const lab = useGroupBalanceLab({ spec, locale })
  const [many, few] = spec.groups
  const names = {
    many: many[locale],
    few: few[locale],
    all: TEXT.everyone[locale],
    mix: TEXT.mix[locale],
  }
  const people = spec.people[locale]
  const extra = spec.extra[locale]
  return (
    <LabFrame
      locale={locale}
      title={TEXT.title[locale]}
      task={TEXT.task[locale]}
      reading={lab.reading}
      simulated={TEXT.simulated[locale]}
      controls={
        <>
          <Button
            variant={lab.isOpen ? 'outline' : 'primary'}
            className='justify-self-start'
            onClick={lab.onToggle}
          >
            {TEXT[lab.isOpen ? 'close' : 'open'][locale]}
          </Button>
          <div className='@container'>
            <div className='grid grid-cols-[minmax(0,1fr)] items-end gap-x-10 gap-y-5 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,21rem)]'>
              <Slider
                label={fillText(TEXT.share[locale], names)}
                display={lab.display}
                value={lab.share}
                min={SHARES[0]}
                max={SHARES.at(-1) ?? 0}
                step={SHARES[1] - SHARES[0]}
                locale={locale}
                onValueChange={lab.onShareChange}
              />
              <Switch
                label={fillText(TEXT.record[locale], { extra })}
                checked={lab.hasExtra}
                disabled={!lab.isOpen}
                onCheckedChange={lab.onExtraChange}
              />
            </div>
          </div>
          <LabGoal {...lab.goal} locale={locale} />
        </>
      }
    >
      <div className='@container/lab'>
        <div className='grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-3 @xl/lab:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]'>
          <div className='grid content-start gap-3 @xl/lab:gap-7'>
            <GroupBalanceTraining
              title={fillText(TEXT.learns[locale], {
                total: TRAINED_WITH,
                people,
              })}
              note={fillText(TEXT.perFigure[locale], { size: PER_FIGURE })}
              share={lab.share}
              names={names}
              counts={lab.counts}
              picture={lab.pictures.training}
            />
            <GroupBalanceFacts
              title={TEXT.knows[locale]}
              facts={spec.features.map((feature) => feature[locale])}
              extra={{
                name: extra,
                isRecorded: lab.hasExtra,
                missing: TEXT.notRecorded[locale],
              }}
            />
          </div>
          <div className='grid content-start gap-2 @xl/lab:gap-3'>
            <p className='text-sm font-medium text-pretty'>
              {fillText(TEXT.answers[locale], {
                yes: spec.classes[0][locale],
                no: spec.classes[1][locale],
              })}
            </p>
            <GroupBalanceCrowd
              figures={lab.figures}
              scores={lab.scores}
              isOpen={lab.isOpen}
              names={names}
              picture={lab.pictures.crowd}
            />
            <p className='flex flex-wrap items-center gap-x-3 gap-y-1 text-sm'>
              <span>{fillText(TEXT.tested[locale], { people })}</span>
              <span className='flex flex-wrap gap-x-3 gap-y-1'>
                {(['right', 'wrong'] as const).map((kind) => (
                  <span key={kind} className='flex items-center gap-1.5'>
                    <GroupBalanceSwatch kind={kind} />
                    {TEXT[kind][locale]}
                  </span>
                ))}
              </span>
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  )
}

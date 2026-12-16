'use client'

import { GuardrailFilterCompare } from '@/components/labs/guardrail-filter-compare'
import { GuardrailFilterControl } from '@/components/labs/guardrail-filter-control'
import { GuardrailFilterDrawing } from '@/components/labs/guardrail-filter-drawing'
import { GuardrailFilterLegend } from '@/components/labs/guardrail-filter-legend'
import { GuardrailFilterMessage } from '@/components/labs/guardrail-filter-message'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Switch } from '@/components/ui/switch'
import { useGuardrailFilterLab } from '@/hooks/use-guardrail-filter-lab'
import { fillText } from '@/lib/i18n/utils'
import { GUARDRAIL_FILTER_TEXT } from '@/lib/labs/guardrail-filter/constants'
import type { LabProps } from '@/lib/labs/types'

export const GuardrailFilterLab = ({
  spec,
  locale,
}: LabProps<'guardrail-filter'>) => {
  const {
    drawing,
    sure,
    message,
    controls,
    compare,
    goal,
    reading,
    simulated,
    isSecretIn,
    onLevelChange,
    onCheckChange,
    onSecretChange,
    onPersonChange,
    onVerdictChange,
  } = useGuardrailFilterLab({ spec, locale })
  const secret = spec.secret?.[locale]
  return (
    <LabFrame
      locale={locale}
      title={GUARDRAIL_FILTER_TEXT.title[locale]}
      task={GUARDRAIL_FILTER_TEXT.task[locale]}
      reading={reading}
      simulated={simulated}
      controls={
        <>
          <div className='@container'>
            {/* Wide, a switch and a row of levels share a line: each in a cell of
                its own, so they line up whatever their height. */}
            <div className='grid grid-cols-[minmax(0,1fr)] gap-4 @2xl:grid-cols-2 @2xl:gap-2 @2xl:*:content-center @2xl:*:rounded-2xl @2xl:*:border @2xl:*:px-3 @2xl:*:py-3'>
              {controls.map((control) => (
                <GuardrailFilterControl
                  key={control.id}
                  control={control}
                  onLevelChange={onLevelChange}
                  onCheckChange={onCheckChange}
                />
              ))}
              {secret ? (
                <Switch
                  label={fillText(GUARDRAIL_FILTER_TEXT.secretIn[locale], {
                    secret,
                  })}
                  checked={isSecretIn}
                  onCheckedChange={onSecretChange}
                />
              ) : null}
            </div>
          </div>
          {compare ? (
            <GuardrailFilterCompare
              locale={locale}
              compare={compare}
              onPersonChange={onPersonChange}
              onVerdictChange={onVerdictChange}
            />
          ) : null}
          <LabGoal {...goal} locale={locale} />
        </>
      }
    >
      <div className='grid grid-cols-[minmax(0,1fr)] gap-3'>
        <p className='px-2 pb-1 text-sm text-muted-foreground sm:px-0'>
          {GUARDRAIL_FILTER_TEXT.hint[locale]}
        </p>
        <GuardrailFilterDrawing {...drawing} locale={locale} />
        <GuardrailFilterLegend locale={locale} sure={sure} secret={secret} />
        {message ? (
          <div className='@container px-2 sm:px-0'>
            <GuardrailFilterMessage {...message} />
          </div>
        ) : null}
      </div>
    </LabFrame>
  )
}

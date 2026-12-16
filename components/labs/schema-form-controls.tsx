import { SchemaFormAnswer } from '@/components/labs/schema-form-answer'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Toggle } from '@/components/ui/toggle'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  OTHER,
  SCHEMA_FORM_TEXT,
  UNCLEAR,
} from '@/lib/labs/schema-form/constants'
import type { Did, SchemaFormView } from '@/lib/labs/schema-form/types'

type SchemaFormControlsProps = {
  locale: Locale
  panel: SchemaFormView['panel']
  controls: SchemaFormView['controls']
  did: Did
  answer: SchemaFormView['answer']
}

/**
 * How the schema asks for each field, in the order of its bands. On a phone the
 * answer to a choice opens under its control. A wide lab has a place for it.
 */
export const SchemaFormControls = ({
  locale,
  panel,
  controls: { order, unit, total },
  did,
  answer,
}: SchemaFormControlsProps) => {
  const presence = (['required', 'nullable'] as const).map((value) => ({
    value,
    label: pick(SCHEMA_FORM_TEXT[value], locale),
  }))
  const options = [
    { name: OTHER, isOn: unit.other, onChange: unit.onOtherChange },
    { name: UNCLEAR, isOn: unit.unclear, onChange: unit.onUnclearChange },
  ]
  const answerTo = (...controls: Did[]) =>
    answer && controls.includes(did) ? (
      <SchemaFormAnswer answer={answer} className='@xl:hidden' />
    ) : null
  return (
    <div ref={panel} className='@container'>
      <div className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-4 @xl:grid-cols-[auto_minmax(0,1fr)]'>
        <div data-answers='order' className='grid gap-2'>
          <SegmentedControl {...order} options={presence} />
          {answerTo('order')}
        </div>
        <div data-answers='other unclear' className='grid gap-2'>
          <div role='group' aria-label={unit.label} className='grid gap-2'>
            <span aria-hidden className='text-sm font-medium'>
              {unit.label}
            </span>
            <div className='flex min-h-13 flex-wrap items-center gap-2'>
              {options.map(({ name, isOn, onChange }) => (
                <Toggle key={name} pressed={isOn} onPressedChange={onChange}>
                  <svg
                    aria-hidden
                    viewBox='0 0 20 20'
                    strokeWidth={1.75}
                    className='fill-none stroke-current'
                  >
                    <circle cx={10} cy={10} r={5.5} />
                  </svg>
                  {fillText(pick(SCHEMA_FORM_TEXT.withOption, locale), {
                    option: name,
                  })}
                </Toggle>
              ))}
            </div>
          </div>
          {answerTo('other', 'unclear')}
        </div>
        <div data-answers='total' className='grid gap-2'>
          <SegmentedControl {...total} options={presence} />
          {answerTo('total')}
        </div>
        <div className='hidden min-h-20 content-end @xl:grid'>
          {answer && did !== 'pick' ? (
            <SchemaFormAnswer answer={answer} />
          ) : null}
        </div>
      </div>
    </div>
  )
}

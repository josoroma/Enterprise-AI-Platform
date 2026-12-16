import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { SCHEMA_FORM_TEXT } from '@/lib/labs/schema-form/constants'
import type { PicksView, Spot } from '@/lib/labs/schema-form/types'

type SchemaFormPicksProps = { locale: Locale; picks: PicksView; spots: Spot[] }

/** A button over the amounts of each invoice, so its answer shows right there. */
export const SchemaFormPicks = ({
  locale,
  picks: { value, names, onPick },
  spots,
}: SchemaFormPicksProps) => (
  <div role='group' aria-label={pick(SCHEMA_FORM_TEXT.picks, locale)}>
    {spots.map(({ id, left, top, width, height }) => (
      <button
        key={id}
        type='button'
        aria-label={names[id]}
        aria-pressed={id === value}
        onClick={() => onPick(id)}
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: `${width}%`,
          height: `${height}%`,
        }}
        className='absolute animate-reveal cursor-pointer touch-manipulation rounded-lg border-2 border-dashed border-signal transition-colors hover:bg-signal/10 aria-pressed:border-solid aria-pressed:bg-signal/10'
      />
    ))}
  </div>
)

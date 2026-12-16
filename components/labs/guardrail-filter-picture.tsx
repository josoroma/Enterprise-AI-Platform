import type { KeyboardEvent } from 'react'

import { GuardrailFilterGate } from '@/components/labs/guardrail-filter-gate'
import { GuardrailFilterLane } from '@/components/labs/guardrail-filter-lane'
import { GuardrailFilterModel } from '@/components/labs/guardrail-filter-model'
import { GuardrailFilterRow } from '@/components/labs/guardrail-filter-row'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import {
  DRAWING,
  GATE_NAMES,
  GUARDRAIL_FILTER_TEXT,
} from '@/lib/labs/guardrail-filter/constants'
import type { Picture } from '@/lib/labs/guardrail-filter/types'

export type GuardrailFilterPictureProps = {
  locale: Locale
  description: string
  isSecretIn: boolean | null
  still: boolean
  onOpen: (id: string) => void
  onLaneKeyDown: (event: KeyboardEvent<SVGElement>, at: number) => void
}

export const GuardrailFilterPicture = ({
  locale,
  picture,
  description,
  isSecretIn,
  still,
  onOpen,
  onLaneKeyDown,
  className,
}: GuardrailFilterPictureProps & { picture: Picture; className: string }) => {
  const { frame, height, lanes, gates, model } = picture
  const name = {
    y: DRAWING.fontSize,
    textAnchor: 'middle',
    fontSize: DRAWING.fontSize,
  } as const
  return (
    <svg
      role='group'
      aria-label={description}
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('h-auto w-full select-none', className)}
    >
      <g aria-hidden className='fill-foreground font-medium'>
        {gates.map(({ id, x }) => (
          <text key={id} {...name} x={x}>
            {GATE_NAMES[id][frame.words ? 'long' : 'short'][locale]}
          </text>
        ))}
        <text {...name} x={model.x + model.width / 2}>
          {GUARDRAIL_FILTER_TEXT.model[locale]}
        </text>
        <text {...name} x={frame.mark}>
          {GUARDRAIL_FILTER_TEXT.isGood[locale]}
        </text>
      </g>
      <g
        role='toolbar'
        aria-orientation='vertical'
        aria-label={GUARDRAIL_FILTER_TEXT.messages[locale]}
      >
        {lanes.map((drawing, at) => (
          <GuardrailFilterRow
            key={drawing.lane.id}
            drawing={drawing}
            frame={frame}
            onOpen={onOpen}
            onKeyDown={(event) => onLaneKeyDown(event, at)}
          />
        ))}
      </g>
      <g aria-hidden className='pointer-events-none'>
        {lanes.map((drawing) => (
          <GuardrailFilterLane
            key={`${drawing.lane.id}-${drawing.lane.run}`}
            locale={locale}
            drawing={drawing}
            frame={frame}
            still={still}
          />
        ))}
        {gates.map((gate) => (
          <GuardrailFilterGate key={gate.id} gate={gate} still={still} />
        ))}
        <GuardrailFilterModel
          locale={locale}
          picture={picture}
          isSecretIn={isSecretIn}
          still={still}
        />
      </g>
    </svg>
  )
}

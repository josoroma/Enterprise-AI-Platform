import { useLayoutEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { pick } from '@/lib/i18n/utils'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import { FRAMES, MOVE_TRANSITION } from '@/lib/labs/schema-form/constants'
import { drawForm } from '@/lib/labs/schema-form/drawing'
import {
  answerChoice,
  describeDrawing,
  describeGoal,
  describeState,
  namePick,
} from '@/lib/labs/schema-form/texts'
import type { Did, SchemaFormView, Shape } from '@/lib/labs/schema-form/types'
import {
  changeShape,
  pickInvoice,
  startForm,
} from '@/lib/labs/schema-form/utils'
import type { LabProps } from '@/lib/labs/types'

/** The schema the reader sets, and the records it gives. */
export const useSchemaFormLab = ({
  spec,
  locale,
}: LabProps<'schema-form'>): SchemaFormView => {
  const [state, setState] = useState(startForm)
  const still = useLessMotion()
  const panel = useRef<HTMLDivElement>(null)
  const held = useRef<number | null>(null)

  const topOf = (did: Did): number | null =>
    panel.current
      ?.querySelector(`[data-answers~='${did}']`)
      ?.getBoundingClientRect().top ?? null

  // On a phone, the answer above closes as a new one opens. The page moves with
  // it, so the control stays under the finger.
  useLayoutEffect(() => {
    const before = held.current
    const now = topOf(state.did)
    held.current = null
    if (before !== null && now !== null && Math.abs(now - before) > 1)
      window.scrollBy({ top: now - before, behavior: 'instant' })
  }, [state])

  const change = <Key extends keyof Shape>(key: Key, value: Shape[Key]) => {
    held.current = topOf(key)
    setState((current) => changeShape(spec, current, key, value))
  }
  const { fields } = spec

  return {
    narrow: drawForm(FRAMES.narrow, spec, state, locale),
    wide: drawForm(FRAMES.wide, spec, state, locale),
    description: describeDrawing(spec, state, locale),
    motion: {
      hasMoved: state.did !== 'start',
      transition: still ? STILL_TRANSITION : MOVE_TRANSITION,
    },
    panel,
    controls: {
      order: {
        label: pick(fields.order.label, locale),
        value: state.shape.order,
        onValueChange: (value) => change('order', value),
      },
      unit: {
        label: pick(fields.unit.label, locale),
        other: state.shape.other,
        unclear: state.shape.unclear,
        onOtherChange: (value) => change('other', value),
        onUnclearChange: (value) => change('unclear', value),
      },
      total: {
        label: pick(fields.total.label, locale),
        value: state.shape.total,
        onValueChange: (value) => change('total', value),
      },
    },
    picks: state.isShaped
      ? {
          value: state.pick,
          names: Object.fromEntries(
            spec.invoices.map((invoice) => [
              invoice.id,
              namePick(invoice, locale),
            ]),
          ),
          onPick: (id) => setState((current) => pickInvoice(spec, current, id)),
        }
      : null,
    did: state.did,
    answer: answerChoice(spec, state, locale),
    goal: describeGoal(state, locale),
    reading: describeState(spec, state, locale),
    isAtStart: state.did === 'start',
    onRestart: () => setState(startForm()),
  }
}

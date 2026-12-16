import { animate } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { FRAMES } from '@/lib/labs/tool-checkpoint/constants'
import {
  countBy,
  isOver,
  lengthOf,
  placeDot,
  planBatch,
} from '@/lib/labs/tool-checkpoint/journey'
import type {
  CheckpointState,
  Message,
  Place,
  Rule,
} from '@/lib/labs/tool-checkpoint/types'
import {
  currentRule,
  followBatch,
  openRule,
  placeRule,
  sendBatch,
  startCheckpoint,
  stateOf,
  writeMessage,
} from '@/lib/labs/tool-checkpoint/utils'
import {
  judgeSetup,
  listRules,
  nameBatch,
  tellExample,
  viewGoal,
  viewRecord,
  viewScene,
} from '@/lib/labs/tool-checkpoint/view'
import type { LabProps } from '@/lib/labs/types'

/** The place of each rule, and the batch of conversations on the road. */
export const useToolCheckpointLab = ({
  spec,
  locale,
}: LabProps<'tool-checkpoint'>) => {
  const [state, setState] = useState<CheckpointState>(() =>
    startCheckpoint(spec),
  )
  // Seconds since the batch left Claude, while it moves.
  const [at, setAt] = useState<number | null>(null)
  const still = useLessMotion()
  const stopBatch = useRef<(() => void) | null>(null)

  useEffect(() => () => stopBatch.current?.(), [])

  const rule = currentRule(spec, state)
  if (!rule) throw new Error('The lab has a rule')
  const setup = stateOf(state, rule)
  const { place, message, run } = setup

  const fates = followBatch(rule, setup, run)
  const plans = {
    narrow: planBatch(FRAMES.narrow, rule, setup, fates),
    wide: planBatch(FRAMES.wide, rule, setup, fates),
  }

  const rest = () => {
    stopBatch.current?.()
    stopBatch.current = null
    setAt(null)
  }

  const play = (next: CheckpointState, changed: Rule) => {
    rest()
    setState(next)
    if (still) return
    const then = stateOf(next, changed)
    const length = lengthOf(
      planBatch(
        FRAMES.wide,
        changed,
        then,
        followBatch(changed, then, then.run),
      ),
    )
    setAt(0)
    const moving = animate(0, length, {
      duration: length,
      ease: 'linear',
      onUpdate: setAt,
      onComplete: () => setAt(null),
    })
    stopBatch.current = () => moving.stop()
  }

  const counts = countBy(plans.wide, at)
  const draw = (size: keyof typeof FRAMES) =>
    plans[size].map((steps) => placeDot(steps, at))

  return {
    rules: listRules(spec, state, locale),
    rule: rule.id,
    place,
    message: rule.kind === 'guard' && place === 'before' ? message : null,
    messages: rule.kind === 'guard' ? rule.message : null,
    drawing: {
      scene: viewScene(
        spec,
        rule,
        setup,
        fates,
        counts,
        (index) => isOver(plans.wide[index] ?? [], at),
        locale,
      ),
      dots: { narrow: draw('narrow'), wide: draw('wide') },
      still,
    },
    /** Announced, so a batch that ends like the last one is heard too. */
    batch: nameBatch(run, locale),
    verdict: judgeSetup(rule, setup, fates, locale),
    example: tellExample(rule, setup, fates, locale),
    record: viewRecord(rule, setup, locale),
    goal: viewGoal(spec, state, locale),
    onRuleChange: (id: string) => {
      rest()
      setState(openRule(state, id))
    },
    onPlaceChange: (next: Place) => {
      if (next !== place) play(placeRule(state, rule, next), rule)
    },
    onMessageChange: (next: Message) =>
      play(writeMessage(state, rule, next), rule),
    onAnother: () => play(sendBatch(state, rule), rule),
  }
}

import { animate } from 'motion/react'
import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText } from '@/lib/i18n/utils'
import {
  BOUNDARY_TRAINER_TEXT,
  LAYOUTS,
  MAX_STEPS,
  SWING,
} from '@/lib/labs/boundary-trainer/constants'
import {
  drawPlot,
  nearestExample,
  readingOrder,
} from '@/lib/labs/boundary-trainer/plot'
import type { Plot, TrainerState } from '@/lib/labs/boundary-trainer/types'
import {
  chooseGroups,
  judge,
  lineAlong,
  startTrainer,
  swingPath,
  toggleLabel,
  trainFor,
} from '@/lib/labs/boundary-trainer/utils'
import {
  describeExample,
  describeGoal,
  describeHistory,
  describePicture,
  describeReading,
  nameTarget,
  scoreGroups,
} from '@/lib/labs/boundary-trainer/view'
import { stepByKey } from '@/lib/labs/keys'
import type { Weights } from '@/lib/labs/learning'
import type { LabProps } from '@/lib/labs/types'

export const useBoundaryTrainerLab = ({
  spec,
  locale,
}: LabProps<'boundary-trainer'>) => {
  const [state, setState] = useState<TrainerState>(() => startTrainer(spec))
  // Where the line is drawn while it turns to its next place, and whether it
  // passes other steps on the way.
  const [swing, setSwing] = useState<{
    line: Weights
    isJump: boolean
  } | null>(null)
  const [pointed, setPointed] = useState<number | null>(null)
  const [tabStop, setTabStop] = useState(
    () => readingOrder(spec.examples)[0] ?? 0,
  )
  const still = useLessMotion()
  const stopSwing = useRef<(() => void) | null>(null)
  const training = useMemo(() => trainFor(spec, state), [spec, state])
  const drawn = swing?.line ?? training.line
  const order = readingOrder(spec.examples)

  useEffect(() => () => stopSwing.current?.(), [])

  const go = (next: TrainerState) => {
    stopSwing.current?.()
    setState(judge(spec, next))
    const path = swingPath(spec, state, next, drawn)
    if (still || path.at(-1)?.join() === drawn.join()) {
      setSwing(null)
      return
    }
    const isJump = path.length > 2
    setSwing({ line: drawn, isJump })
    const run = animate(0, 1, {
      duration: SWING.first + SWING.next * (path.length - 2),
      ease: isJump ? 'easeInOut' : 'easeOut',
      onUpdate: (share) => setSwing({ line: lineAlong(path, share), isJump }),
      onComplete: () => setSwing(null),
    })
    stopSwing.current = () => run.stop()
  }

  const changeLabel = (index: number) => {
    setPointed(index)
    setTabStop(index)
    go(toggleLabel(state, index))
  }

  // In a jump, the lines of the steps before the last are still ahead.
  const past = { log: swing?.isJump ? [] : training.log }
  const plots = {
    narrow: drawPlot(spec, state, past, drawn, LAYOUTS.narrow, locale),
    wide: drawPlot(spec, state, past, drawn, LAYOUTS.wide, locale),
  }

  /** The example under the pointer, in whichever drawing is on screen. */
  const exampleAt = (
    { currentTarget, clientX, clientY }: MouseEvent<SVGSVGElement>,
    { layout, marks }: Plot,
  ) => {
    const { left, top, width } = currentTarget.getBoundingClientRect()
    const scale = layout.width / width
    return nearestExample(
      { x: (clientX - left) * scale, y: (clientY - top) * scale },
      marks,
      layout.reach,
    )
  }

  const targets = {
    label: BOUNDARY_TRAINER_TEXT.targets[locale],
    targets: order.map((index) => ({
      index,
      name: nameTarget(spec, state, training, index, locale),
    })),
    tabStop,
    onChange: changeLabel,
    onPlotClick: (event: MouseEvent<SVGSVGElement>, plot: Plot) => {
      const index = exampleAt(event, plot)
      if (index !== null) changeLabel(index)
    },
    // A finger that scrolls over the plot is not pointing at anything.
    onPlotPointerMove: (event: PointerEvent<SVGSVGElement>, plot: Plot) => {
      if (event.pointerType === 'mouse') setPointed(exampleAt(event, plot))
    },
    onPlotPointerLeave: (event: PointerEvent) => {
      if (event.pointerType === 'mouse') setPointed(null)
    },
    onTargetFocus: (index: number) => {
      setPointed(index)
      setTabStop(index)
    },
    onTargetBlur: () => setPointed(null),
    onTargetKeyDown: (event: KeyboardEvent<SVGGElement>, index: number) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        changeLabel(index)
        return
      }
      const next = stepByKey(event.key, order.indexOf(index), order.length - 1)
      if (next === undefined) return
      event.preventDefault()
      const target = event.currentTarget.parentElement?.children[next]
      if (target instanceof SVGGElement) target.focus()
    },
  }

  return {
    drawing: {
      plots,
      picture: describePicture(spec, state, training, locale),
      isTesting: state.isTesting,
      pointed,
      targets: spec.missing ? null : targets,
    },
    /** What to do with the examples, or the one the reader points at. */
    hint: spec.missing
      ? null
      : pointed === null
        ? [
            BOUNDARY_TRAINER_TEXT.tapHint[locale],
            BOUNDARY_TRAINER_TEXT.keyHint[locale],
          ]
        : describeExample(spec, state, pointed, locale),
    scores: scoreGroups(spec, state, drawn, locale),
    history: describeHistory(spec, state, training, locale),
    reading: describeReading(spec, state, training, locale),
    goal: describeGoal(spec, state, locale),
    stepper: {
      step: state.step,
      max: MAX_STEPS,
      display: fillText(BOUNDARY_TRAINER_TEXT.stepOf[locale], {
        step: state.step,
        steps: MAX_STEPS,
      }),
      onStepChange: (step: number) => go({ ...state, step }),
    },
    isTesting: state.isTesting,
    isChanged: state.changed.length > 0,
    withBoth: state.withBoth,
    onTestingChange: (isTesting: boolean) =>
      setState(judge(spec, { ...state, isTesting })),
    onGroupsChange: (withBoth: boolean) =>
      go(chooseGroups(spec, state, withBoth)),
    onRestore: () => go({ ...state, changed: [], step: 0 }),
  }
}

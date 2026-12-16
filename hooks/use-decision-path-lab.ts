import { useEffect, useMemo, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText } from '@/lib/i18n/utils'
import { shownCase } from '@/lib/labs/cases'
import { LAB_TEXT, STILL_TRANSITION } from '@/lib/labs/constants'
import {
  BRANCH_TRANSITION,
  DECISION_PATH_TEXT,
  FRAMES,
} from '@/lib/labs/decision-path/constants'
import type {
  DecisionPathView,
  PathState,
} from '@/lib/labs/decision-path/types'
import { placeTree, viewTree } from '@/lib/labs/decision-path/tree'
import {
  answerQuestion,
  chooseCase,
  describePicture,
  describeReading,
  goBack,
  isSolved,
  nextUnsolved,
  startPath,
  viewDuties,
  viewPrompt,
} from '@/lib/labs/decision-path/utils'
import type { LabProps } from '@/lib/labs/types'

/** Which case is on screen, the answers it has and what they show. */
export const useDecisionPathLab = ({
  spec,
  locale,
}: LabProps<'decision-path'>): DecisionPathView => {
  const [state, setState] = useState(() => startPath(spec))
  const still = useLessMotion()
  const casesRef = useRef<HTMLDivElement>(null)
  const promptRef = useRef<HTMLParagraphElement>(null)
  const follows = useRef<'question' | 'case' | null>(null)
  const trees = useMemo(
    () => ({
      small: placeTree(spec, FRAMES.small, locale),
      narrow: placeTree(spec, FRAMES.narrow, locale),
      wide: placeTree(spec, FRAMES.wide, locale),
    }),
    [spec, locale],
  )

  // The button just pressed is gone, so focus goes to what took its place. A
  // new case can be above the top of the screen, and then it scrolls in.
  useEffect(() => {
    const target = follows.current
    follows.current = null
    if (!target) return
    promptRef.current?.focus({ preventScroll: true })
    if (target === 'question') return
    shownCase(casesRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  const follow = (next: PathState, target: 'question' | 'case') => {
    follows.current = target
    setState(next)
  }

  const prompt = viewPrompt(spec, state, locale)
  const another = nextUnsolved(spec, state)
  const isOver = isSolved(spec, state)

  return {
    casesRef,
    promptRef,
    cases: {
      value: state.current,
      cases: spec.cases.map(({ id, text }) => ({
        id,
        text: text[locale],
        isDone: state.solved.includes(id),
      })),
      onValueChange: (id) => setState((current) => chooseCase(current, id)),
    },
    prompt: {
      ...prompt,
      next:
        prompt.number === null
          ? {
              label: (another ? DECISION_PATH_TEXT.another : LAB_TEXT.restart)[
                locale
              ],
              isRestart: !another,
              onPress: () =>
                follow(
                  another ? chooseCase(state, another) : startPath(spec),
                  'case',
                ),
            }
          : null,
      onAnswer: (id) => {
        const next = answerQuestion(spec, state, id)
        if (next.missed.length > state.missed.length) setState(next)
        else follow(next, 'question')
      },
      onBack: () => {
        const next = goBack(state)
        // On the first question the button is gone too.
        if (viewPrompt(spec, next, locale).canGoBack) setState(next)
        else follow(next, 'question')
      },
    },
    drawing: {
      trees: {
        small: viewTree(spec, state, trees.small),
        narrow: viewTree(spec, state, trees.narrow),
        wide: viewTree(spec, state, trees.wide),
      },
      picture: describePicture(spec, state, locale),
      transition: still ? STILL_TRANSITION : BRANCH_TRANSITION,
    },
    // With one case there is nothing to compare its line with.
    legend:
      prompt.number === null && state.solved.length > 1
        ? DECISION_PATH_TEXT.legend[locale]
        : null,
    duties: viewDuties(spec, state, locale),
    goal: {
      reached: isOver,
      text: isOver
        ? spec.finding[locale]
        : fillText(DECISION_PATH_TEXT.goal[locale], {
            count: spec.cases.length,
          }),
    },
    reading: describeReading(spec, state, locale),
    simulated: [
      DECISION_PATH_TEXT.simulated[locale],
      ...(spec.piles ? [DECISION_PATH_TEXT.simulatedDuties[locale]] : []),
    ].join(' '),
  }
}

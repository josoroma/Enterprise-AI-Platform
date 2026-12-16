import { useEffect, useRef, useState } from 'react'

import { fillText } from '@/lib/i18n/utils'
import { nextLeft, shownCase } from '@/lib/labs/cases'
import { SESSION_TREE_TEXT } from '@/lib/labs/session-tree/constants'
import type { Answer, Way } from '@/lib/labs/session-tree/types'
import {
  answerCase,
  currentAnswer,
  currentCase,
  openCase,
  startTree,
} from '@/lib/labs/session-tree/utils'
import {
  readTree,
  tellVerdict,
  viewChoices,
  viewCommand,
  viewGoal,
  viewTree,
  viewVerdict,
} from '@/lib/labs/session-tree/view'
import type { LabProps } from '@/lib/labs/types'

/** The situation on screen, how the reader goes on and what comes of it. */
export const useSessionTreeLab = ({
  spec,
  locale,
}: LabProps<'session-tree'>) => {
  const [state, setState] = useState(() => startTree(spec))
  const casesRef = useRef<HTMLDivElement>(null)
  const askRef = useRef<HTMLParagraphElement>(null)
  const isLeaving = useRef(false)

  // The button that opens another situation goes away with the old one. Focus
  // goes to the question, and the situation it asks about scrolls in.
  useEffect(() => {
    if (!isLeaving.current) return
    isLeaving.current = false
    askRef.current?.focus({ preventScroll: true })
    shownCase(casesRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  const item = currentCase(spec, state)
  const answer = currentAnswer(state)
  const isSolved = state.solved.includes(item.id)
  const another = isSolved
    ? nextLeft(spec.cases, item.id, ({ id }) => state.solved.includes(id))
    : null
  const give = (next: Answer) => setState(answerCase(spec, state, next))

  return {
    casesRef,
    askRef,
    task: fillText(SESSION_TREE_TEXT.task[locale], {
      story: spec.story[locale],
    }),
    cases: {
      value: item.id,
      cases: spec.cases.map(({ id, happened }) => ({
        id,
        text: happened[locale],
        isDone: state.solved.includes(id),
      })),
      onValueChange: (id: string) => setState(openCase(state, id)),
    },
    choices: viewChoices(spec, state, locale),
    onChoose: (way: Way) => {
      // Pressing the same one again does not take back what the reader told.
      if (way !== answer?.way) give({ way, isTold: false })
    },
    command: viewCommand(spec, state, locale),
    tell:
      answer?.way === 'resume' && item.changed.length > 0
        ? {
            isOn: answer.isTold,
            onChange: (isTold: boolean) => give({ way: 'resume', isTold }),
          }
        : null,
    tree: viewTree(spec, state, locale),
    verdict: viewVerdict(spec, state, locale),
    onAnother: another
      ? () => {
          isLeaving.current = true
          setState(openCase(state, another))
        }
      : null,
    story: tellVerdict(spec, state, locale),
    reading: readTree(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    note: fillText(SESSION_TREE_TEXT.simulated[locale], {
      total: spec.files.length,
    }),
    isAtStart: Object.keys(state.answers).length === 0,
    onRestart: () => {
      isLeaving.current = true
      setState(startTree(spec))
    },
  }
}

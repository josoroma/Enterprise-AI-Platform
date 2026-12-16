import { useEffect, useRef, useState } from 'react'

import { nextLeft, shownCase } from '@/lib/labs/cases'
import { isPart, writeCommand } from '@/lib/labs/command-run/command'
import { COMMAND_RUN_TEXT } from '@/lib/labs/command-run/constants'
import {
  describeReading,
  viewLanes,
  viewOptions,
  viewVerdict,
} from '@/lib/labs/command-run/texts'
import type { CommandState } from '@/lib/labs/command-run/types'
import {
  chooseOption,
  findSolutions,
  openProblem,
  startLab,
} from '@/lib/labs/command-run/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabProps } from '@/lib/labs/types'

/** The command the reader is building and how its three runs end. */
export const useCommandRunLab = ({ spec, locale }: LabProps<'command-run'>) => {
  const [state, setState] = useState(() => startLab(spec))
  const [solution] = useState(() => findSolutions(spec)[0] ?? {})
  const casesRef = useRef<HTMLDivElement>(null)
  const questionRef = useRef<HTMLParagraphElement>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const follows = useRef(false)

  // The button just pressed is below the runs. The next problem is above them.
  useEffect(() => {
    if (!follows.current) return
    follows.current = false
    questionRef.current?.focus({ preventScroll: true })
    // The page can still be on its way to the button, and would end up there.
    window.scrollBy({ top: 0, behavior: 'instant' })
    shownCase(casesRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  const { problem, choices, tries, isMet } = state

  // The runs are below the options, and a small phone would not show them all.
  useEffect(() => {
    if (tries > 0) boardRef.current?.scrollIntoView({ block: 'nearest' })
  }, [tries])

  const isSolved = (part: string) => choices[part] === solution[part]
  const another = nextLeft(spec.problems, problem, ({ id }) => isSolved(id))
  const verdict = viewVerdict(spec, state, solution, locale)

  const follow = (next: CommandState) => {
    follows.current = true
    setState(next)
  }
  const open = (id: string | null) =>
    isPart(id) ? openProblem(state, id) : null

  return {
    casesRef,
    questionRef,
    cases: {
      value: problem,
      cases: spec.problems.map(({ id, says }) => ({
        id,
        text: says[locale],
        isDone: isSolved(id),
      })),
      onValueChange: (id: string) => {
        const next = open(id)
        if (next) setState(next)
      },
    },
    options: {
      problem,
      options: viewOptions(spec, state, solution, locale),
      onValueChange: (option: string) =>
        setState((current) => chooseOption(spec, current, option)),
    },
    verdict: {
      verdict,
      /** Every text that can go here, so it keeps the room of the longest. */
      reasons:
        spec.problems
          .find(({ id }) => id === problem)
          ?.options.map(({ why }) => why[locale]) ?? [],
    },
    command: { lines: writeCommand(spec, choices, locale), problem },
    runs: { lanes: viewLanes(spec, state, locale), tries, boardRef },
    next: isSolved(problem)
      ? {
          label: (another ? COMMAND_RUN_TEXT.next : LAB_TEXT.restart)[locale],
          isRestart: another === null,
          onPress: () => follow(open(another) ?? startLab(spec)),
        }
      : null,
    goal: {
      reached: isMet,
      text: (isMet ? spec.finding : COMMAND_RUN_TEXT.goal)[locale],
      hint: COMMAND_RUN_TEXT.hint[locale],
    },
    reading: {
      verdict: verdict
        ? `${COMMAND_RUN_TEXT[verdict.isRight ? 'right' : 'wrong'][locale]} ${verdict.text} `
        : '',
      runs: describeReading(spec, state, locale),
    },
  }
}

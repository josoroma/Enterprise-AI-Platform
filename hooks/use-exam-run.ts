import { useMemo, useRef, useState } from 'react'
import type { RefObject } from 'react'

import { useProgress } from '@/hooks/use-progress'
import { STRAY_TAP_MS } from '@/lib/exam/constants'
import type { ExamPaper, SubmitReason } from '@/lib/exam/types'
import {
  attemptOrder,
  examRecord,
  gradeExam,
  mapItems,
  questionSources,
} from '@/lib/exam/utils'
import { isoDay } from '@/lib/format/utils'
import type { ExamAttempt } from '@/lib/progress/schema'
import { isComplete, toggleChoice } from '@/lib/questions/utils'

/**
 * An attempt being taken. All of it is saved as it happens. The time used goes
 * along with each of those changes, and by itself only when the clock stops.
 */
export const useExamRun = (
  paper: ExamPaper,
  attempt: ExamAttempt,
  headingRef: RefObject<HTMLHeadingElement | null>,
  onMove: (change: () => void) => void,
) => {
  const changeExam = useProgress((state) => state.changeExam)
  const finishExam = useProgress((state) => state.finishExam)
  const seconds = useRef(attempt.seconds)
  const [dialog, setDialog] = useState<{ open: boolean; reason: SubmitReason }>(
    { open: false, reason: 'asked' },
  )
  // What the dialog interrupted by itself: when, and where focus was.
  const interrupted = useRef<{ at: number; focus: Element | null }>({
    at: 0,
    focus: null,
  })
  const { number, started } = attempt
  const questions = useMemo(() => attemptOrder(paper, number), [paper, number])
  const items = mapItems(questions, attempt)
  const index = Math.max(
    0,
    questions.findIndex((question) => question.id === attempt.questionId),
  )
  const question = questions[index]
  const key = { courseId: paper.courseId, started }
  const chosen = (question && attempt.answers[question.id]) ?? []
  const isInstant = attempt.feedback === 'instant'
  const isExplained =
    question !== undefined && isInstant && isComplete(question, chosen)

  const save = (change: (current: ExamAttempt) => Partial<ExamAttempt>) =>
    changeExam(key, (current) => ({
      ...current,
      seconds: seconds.current,
      ...change(current),
    }))

  return {
    items,
    index,
    question,
    scenario: paper.scenarios.find(({ id }) => id === question?.scenarioId),
    dialog,
    chosen,
    isInstant,
    isExplained,
    /** What the explanations on the page cite. */
    sources: isExplained ? questionSources([question], paper.sources) : [],
    lesson: isExplained
      ? paper.lessons.find(({ id }) => id === question.lessonId)
      : undefined,
    isFlagged: question !== undefined && attempt.flagged.includes(question.id),
    onChoose: (questionId: string, optionIds: string[]) =>
      save(({ answers }) => ({
        questionId,
        answers: { ...answers, [questionId]: optionIds },
      })),
    onFlag: (questionId: string, on: boolean) =>
      save(({ flagged }) => ({
        questionId,
        flagged: toggleChoice(flagged, questionId, on),
      })),
    onGo: (to: number) =>
      onMove(() => save(() => ({ questionId: questions[to]?.id }))),
    onTick: (used: number) => {
      seconds.current = used
    },
    onClockStop: () => save(() => ({})),
    onClockToggle: () =>
      save(({ clock }) => ({ clock: clock === 'shown' ? 'hidden' : 'shown' })),
    onTimeUp: () => {
      interrupted.current = {
        at: performance.now(),
        focus: document.activeElement,
      }
      setDialog({ open: true, reason: 'time-up' })
    },
    onAsk: () => setDialog({ open: true, reason: 'asked' }),
    /** The clock's button leaves when time is up, and may have had focus. */
    focusAfterDialog: () =>
      dialog.reason === 'time-up' && !interrupted.current.focus?.isConnected
        ? headingRef.current
        : null,
    onDialogChange: (open: boolean, answer: { returnValue?: unknown }) => {
      // Not Date.now(), which goes back when the device's clock is changed.
      const sinceTimeUp = performance.now() - interrupted.current.at
      if (dialog.reason === 'time-up' && sinceTimeUp < STRAY_TAP_MS) return
      setDialog((current) => ({ ...current, open }))
      if (answer.returnValue !== 'confirm') return
      onMove(() => {
        save(() => ({}))
        finishExam(key, ({ answers }) =>
          examRecord(
            gradeExam({ ...paper, questions }, answers),
            isoDay(new Date()),
          ),
        )
      })
    },
  }
}

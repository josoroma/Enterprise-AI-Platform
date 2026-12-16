import { useMemo, useRef } from 'react'
import { flushSync } from 'react-dom'

import { useProgress } from '@/hooks/use-progress'
import type { ExamItem, ExamPaper } from '@/lib/exam/types'
import {
  attemptOrder,
  gradeExam,
  isShown,
  previousAttempt,
  questionSources,
  recordedGrade,
} from '@/lib/exam/utils'
import type { ExamAttempt, ExamRecord } from '@/lib/progress/schema'
import type { ReviewFilter } from '@/lib/progress/types'

/** A finished attempt: its grade, and which of its questions are on the page. */
export const useExamResult = (
  paper: ExamPaper,
  attempt: ExamAttempt,
  history: ExamRecord[],
) => {
  const filterExam = useProgress((state) => state.filterExam)
  const listRef = useRef<HTMLOListElement>(null)
  const { courseId } = paper
  const { number, started } = attempt
  const result = useMemo(() => {
    const questions = attemptOrder(paper, number)
    return { questions, sources: questionSources(questions, paper.sources) }
  }, [paper, number])
  const count = (by: ReviewFilter) =>
    result.questions.filter((question) => isShown(question, by, attempt)).length
  const counts = {
    all: count('all'),
    missed: count('missed'),
    flagged: count('flagged'),
  }
  const filter = attempt.filter ?? (counts.missed > 0 ? 'missed' : 'all')

  return {
    ...result,
    grade: recordedGrade(
      gradeExam({ ...paper, questions: result.questions }, attempt.answers),
      history.find((record) => record.number === number),
    ),
    previous: previousAttempt(history, number),
    filter,
    counts,
    listRef,
    isVisible: (question: ExamItem) => isShown(question, filter, attempt),
    onFilter: (next: ReviewFilter) => {
      flushSync(() => filterExam({ courseId, started }, next))
      // From the middle of one list, the other one is read from its start.
      const list = listRef.current
      if (list && list.getBoundingClientRect().top < 0)
        list.scrollIntoView({ behavior: 'instant' })
    },
  }
}

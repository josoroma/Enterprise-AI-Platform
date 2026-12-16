import { useState } from 'react'

import { useProgress } from '@/hooks/use-progress'

/** Erases a course's progress once the reader has confirmed it. */
export const useCourseReset = (courseId: string) => {
  const hasProgress = useProgress((state) => courseId in state.courses)
  const resetCourse = useProgress((state) => state.resetCourse)
  const [erased, setErased] = useState(false)

  return {
    hasProgress,
    erased: erased && !hasProgress,
    onAnswer: (open: boolean, answer: { returnValue?: unknown }) => {
      if (open || answer.returnValue !== 'confirm') return
      resetCourse(courseId)
      setErased(true)
    },
  }
}

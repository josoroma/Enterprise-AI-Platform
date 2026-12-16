import { useEffect } from 'react'

import { progressStore } from '@/lib/progress/store'

/**
 * Saves the lesson as the last one opened in its course, once. It waits for
 * saved progress: every change writes the whole store, so an earlier one would
 * erase it.
 */
export const useLessonVisit = (courseId: string, path: string): void => {
  useEffect(() => {
    const record = () => progressStore.getState().visitLesson(courseId, path)
    if (progressStore.persist.hasHydrated()) {
      record()
      return
    }
    const stop = progressStore.persist.onFinishHydration(() => {
      stop()
      record()
    })
    return stop
  }, [courseId, path])
}

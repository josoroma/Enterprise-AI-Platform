// @vitest-environment jsdom
import { renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { PROGRESS_KEY, PROGRESS_VERSION } from '@/lib/progress/constants'

const path = '/garden-basics/soil/watering/'

/** A page that has just opened: its store has not loaded anything yet. */
const openPage = async () => {
  vi.resetModules()
  const { useLessonVisit } = await import('@/hooks/use-lesson-visit')
  const { progressStore } = await import('@/lib/progress/store')
  return {
    progressStore,
    visit: () => renderHook(() => useLessonVisit('garden-basics', path)),
    course: () => progressStore.getState().courses['garden-basics'],
  }
}

describe('useLessonVisit', () => {
  beforeEach(() => {
    window.localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({
        state: {
          courses: {
            'garden-basics': {
              lessons: {
                'parts-of-a-plant': { quiz: { best: 1, attempts: 1 } },
              },
            },
          },
        },
        version: PROGRESS_VERSION,
      }),
    )
  })

  it('waits for saved progress instead of writing over it', async () => {
    const { progressStore, visit, course } = await openPage()
    const before = window.localStorage.getItem(PROGRESS_KEY)
    visit()
    expect(window.localStorage.getItem(PROGRESS_KEY)).toBe(before)

    await progressStore.persist.rehydrate()
    expect(course()?.lastPath).toBe(path)
    expect(course()?.lessons['parts-of-a-plant']?.quiz?.best).toBe(1)
  })

  it('records at once when progress has already loaded', async () => {
    const { progressStore, visit, course } = await openPage()
    await progressStore.persist.rehydrate()
    visit()
    expect(course()?.lastPath).toBe(path)
  })

  it('records one visit, even if progress loads again', async () => {
    const { progressStore, visit, course } = await openPage()
    visit()
    await progressStore.persist.rehydrate()
    expect(course()?.lastPath).toBe(path)

    progressStore.getState().resetCourse('garden-basics')
    await progressStore.persist.rehydrate()
    expect(progressStore.getState().courses).toEqual({})
  })
})

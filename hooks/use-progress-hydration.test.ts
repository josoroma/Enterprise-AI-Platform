// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { useProgressHydration } from '@/hooks/use-progress-hydration'
import { PROGRESS_KEY, PROGRESS_VERSION } from '@/lib/progress/constants'
import { progressStore } from '@/lib/progress/store'

const save = (courseId: string) =>
  window.localStorage.setItem(
    PROGRESS_KEY,
    JSON.stringify({
      state: { courses: { [courseId]: { lessons: {} } } },
      version: PROGRESS_VERSION,
    }),
  )

const otherTabSaved = (key: string) =>
  act(async () => {
    window.dispatchEvent(new StorageEvent('storage', { key }))
  })

const loaded = () => Object.keys(progressStore.getState().courses)

describe('useProgressHydration', () => {
  beforeEach(() => {
    progressStore.setState({ courses: {} })
    save('garden')
  })

  it('loads what was saved', async () => {
    expect(loaded()).toEqual([])
    await act(async () => renderHook(() => useProgressHydration()))
    expect(loaded()).toEqual(['garden'])
  })

  it('loads again when another tab saves, and only for its own key', async () => {
    const { unmount } = await act(async () =>
      renderHook(() => useProgressHydration()),
    )
    save('kitchen')
    await otherTabSaved('something-else')
    expect(loaded()).toEqual(['garden'])
    await otherTabSaved(PROGRESS_KEY)
    expect(loaded()).toEqual(['kitchen'])

    unmount()
    save('garden')
    await otherTabSaved(PROGRESS_KEY)
    expect(loaded()).toEqual(['kitchen'])
  })

  it('loads again when the back button shows a page the browser kept', async () => {
    await act(async () => renderHook(() => useProgressHydration()))
    save('kitchen')
    const show = (persisted: boolean) =>
      act(async () => {
        window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted }))
      })
    await show(false)
    expect(loaded()).toEqual(['garden'])
    await show(true)
    expect(loaded()).toEqual(['kitchen'])
  })
})

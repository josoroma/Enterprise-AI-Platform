// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { PROGRESS_KEY } from '@/lib/progress/constants'
import { browserStorage, createProgressStore } from '@/lib/progress/store'

afterEach(() => {
  vi.restoreAllMocks()
  window.localStorage.clear()
})

describe('browserStorage', () => {
  it('finishes loading when the saved text is not JSON', async () => {
    window.localStorage.setItem(PROGRESS_KEY, '{oops')
    const store = createProgressStore()
    await store.persist.rehydrate()
    expect(store.persist.hasHydrated()).toBe(true)
    expect(store.getState().courses).toEqual({})
  })

  it('finishes loading when the browser blocks storage', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError')
    })
    const store = createProgressStore()
    await store.persist.rehydrate()
    expect(store.persist.hasHydrated()).toBe(true)
  })

  it('keeps working when the browser refuses to save', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError')
    })
    expect(() => browserStorage.setItem(PROGRESS_KEY, '{}')).not.toThrow()
  })
})

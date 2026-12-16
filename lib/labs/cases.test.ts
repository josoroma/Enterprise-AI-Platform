// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'

import { nextLeft, shownCase } from '@/lib/labs/cases'

describe('nextLeft', () => {
  const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
  const next = (current: string, ...done: string[]) =>
    nextLeft(items, current, ({ id }) => done.includes(id))

  it('goes on to the next one left and turns at the end of the list', () => {
    expect(next('a', 'a')).toBe('b')
    expect(next('a', 'a', 'b')).toBe('c')
    expect(next('c', 'c')).toBe('a')
  })

  it('has none when only the current one is left, or none is', () => {
    expect(next('b', 'a', 'c')).toBeNull()
    expect(next('b', 'a', 'b', 'c')).toBeNull()
  })
})

describe('shownCase', () => {
  const stepper = () => {
    const cases = document.createElement('div')
    cases.innerHTML =
      '<label><b role="radio" aria-checked="false"></b></label><label id="on"><b role="radio" aria-checked="true"></b></label>'
    return cases
  }

  it('is the chosen case where the list shows', () => {
    const height = vi
      .spyOn(HTMLElement.prototype, 'offsetHeight', 'get')
      .mockReturnValue(44)
    expect(shownCase(stepper())?.id).toBe('on')
    height.mockRestore()
  })

  it('is the whole stepper where the list is hidden', () => {
    const cases = stepper()
    expect(shownCase(cases)).toBe(cases)
    expect(shownCase(null)).toBeNull()
  })
})

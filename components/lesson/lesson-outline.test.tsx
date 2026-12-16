// @vitest-environment jsdom
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { LessonOutline } from '@/components/lesson/lesson-outline'
import type { OutlineEntry } from '@/lib/lesson/types'

const entries: OutlineEntry[] = [
  { anchor: 'section-root', title: 'The root', kind: 'section' },
  { anchor: 'section-stem', title: 'The stem', kind: 'section' },
  { anchor: 'quiz', title: 'Quiz', kind: 'part' },
]

let report: (changes: Record<string, boolean>) => void = () => {}
let watched: string[] = []

const current = () =>
  screen
    .getAllByRole('link', { hidden: true })
    .filter((link) => link.getAttribute('aria-current') === 'location')
    .map((link) => link.textContent)

describe('LessonOutline', () => {
  beforeEach(() => {
    watched = []
    globalThis.IntersectionObserver = class {
      root = null
      rootMargin = ''
      scrollMargin = ''
      thresholds = []
      constructor(callback: IntersectionObserverCallback) {
        report = (changes) =>
          callback(
            Object.entries(changes).flatMap(([id, isIntersecting]) => {
              const target = document.getElementById(id)
              if (!target) return []
              const box = target.getBoundingClientRect()
              return {
                target,
                isIntersecting,
                intersectionRatio: isIntersecting ? 1 : 0,
                boundingClientRect: box,
                intersectionRect: box,
                rootBounds: null,
                time: 0,
              }
            }),
            this,
          )
      }
      observe(element: Element) {
        watched.push(element.id)
      }
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    }
    render(
      <>
        <LessonOutline entries={entries} locale='en' />
        {entries.map((entry) => (
          <section key={entry.anchor} id={entry.anchor} />
        ))}
      </>,
    )
  })

  afterEach(() => vi.unstubAllGlobals())

  it('links to every place and watches it', () => {
    expect(
      screen
        .getAllByRole('link', { hidden: true })
        .map((link) => link.getAttribute('href')),
    ).toEqual(['#section-root', '#section-stem', '#quiz'])
    expect(watched).toEqual(['section-root', 'section-stem', 'quiz'])
  })

  it('marks the part being read, and nothing above the first', () => {
    expect(current()).toEqual([])
    act(() => report({ 'section-root': true }))
    expect(current()).toEqual(['The root'])
    act(() => report({ 'section-stem': true }))
    expect(current()).toEqual(['The stem'])
    act(() => report({ 'section-root': false, 'section-stem': false }))
    expect(current()).toEqual(['The stem'])
  })

  it('scrolls its own list to the marked part, and back to the top', () => {
    const list = screen.getByRole('navigation', { hidden: true })
    const place = (element: Element, top: number, bottom: number) =>
      vi
        .spyOn(element, 'getBoundingClientRect')
        .mockReturnValue(new DOMRect(0, top, 100, bottom - top))
    const [root, , quiz] = screen.getAllByRole('link', { hidden: true })
    if (!root || !quiz) throw new Error('The outline has no links')
    place(list, 100, 300)
    place(quiz, 340, 384)
    act(() => report({ quiz: true }))
    expect(list.scrollTop).toBe(84)

    place(root, 60, 104)
    act(() => report({ quiz: false, 'section-root': true }))
    expect(list.scrollTop).toBe(44)
  })

  it('marks the last part at the end of the page', () => {
    act(() => report({ 'section-stem': true }))
    vi.stubGlobal('scrollY', 400)
    fireEvent.scroll(window)
    expect(current()).toEqual(['Quiz'])
  })
})

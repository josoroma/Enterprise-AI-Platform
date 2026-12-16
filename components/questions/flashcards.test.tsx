// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'

import { Flashcards } from '@/components/questions/flashcards'
import { progressStore } from '@/lib/progress/store'
import { lessonProgress } from '@/lib/progress/utils'
import { fixtureCourse } from '@/lib/testing/fixture-course'

const lesson = fixtureCourse().modules[0]?.lessons[0]
if (!lesson) throw new Error('The fixture course has no lesson')

const lessonKey = { courseId: 'garden-basics', lessonId: 'parts-of-a-plant' }
const saved = () => lessonProgress(progressStore.getState(), lessonKey).cards

/** What a screen reader meets on the card, in order. */
const spoken = () =>
  [...document.querySelectorAll('p')]
    .filter((line) => !line.closest('[aria-hidden]'))
    .map((line) => line.textContent)
    .filter((text) => /^(Front|Back) /.test(text ?? ''))

const show = () => {
  render(
    <Flashcards
      lessonKey={lessonKey}
      cards={lesson.flashcards.slice(0, 3)}
      locale='en'
    />,
  )
  return userEvent.setup()
}

const flipButton = () => screen.getByRole('button', { name: 'Show the answer' })
const judge = (name: 'I knew it' | 'Review again') =>
  screen.getByRole('button', { name })

describe('Flashcards', () => {
  beforeEach(() => progressStore.getState().resetCourse(lessonKey.courseId))

  it('keeps the answer back until the card is flipped, then reads it second', async () => {
    const user = show()
    expect(spoken()).toEqual(['Front c1'])
    expect(screen.queryByRole('button', { name: 'I knew it' })).toBeNull()

    await user.click(flipButton())
    expect(spoken()).toEqual(['Front c1', 'Back c1'])
    const answer = document.querySelector('[aria-live="polite"]')
    expect(answer?.textContent).toBe('Back c1')

    await user.click(screen.getByRole('button', { name: 'Show the question' }))
    expect(spoken()).toEqual(['Front c1'])
  })

  it.each(['{Enter}', ' '])('flips with the key "%s"', async (key) => {
    const user = show()
    await user.tab()
    expect(document.activeElement).toBe(flipButton())
    await user.keyboard(key)
    expect(spoken()).toEqual(['Front c1', 'Back c1'])
  })

  it('saves each card and moves focus to the next one', async () => {
    const user = show()
    await user.click(flipButton())
    await user.click(judge('I knew it'))
    expect(saved()).toEqual({ c1: 'known' })
    expect(screen.getByText('Cards you know: 1 of 3')).toBeDefined()
    expect(spoken()).toEqual(['Front c2'])
    expect(document.activeElement).toBe(flipButton())
    const description = (flipButton().getAttribute('aria-describedby') ?? '')
      .split(' ')
      .map((id) => document.getElementById(id)?.textContent)
    expect(description).toEqual(['Round 1, card 2 of 3', 'Front c2'])
  })

  it('brings back the cards to review, until all are known', async () => {
    const user = show()
    for (const answer of ['Review again', 'I knew it', 'I knew it'] as const) {
      await user.click(flipButton())
      await user.click(judge(answer))
    }
    expect(spoken()).toEqual(['Front c1'])
    expect(screen.getByText('Round 2, card 1 of 1')).toBeDefined()
    expect(saved()).toEqual({ c1: 'again', c2: 'known', c3: 'known' })

    await user.click(flipButton())
    await user.click(judge('I knew it'))
    const restart = screen.getByRole('button', { name: 'Start over' })
    expect(screen.getByText('All done: you know all 3 cards.')).toBeDefined()
    expect(document.activeElement).toBe(restart)

    await user.click(restart)
    expect(spoken()).toEqual(['Front c1'])
    expect(screen.getByText('Round 1, card 1 of 3')).toBeDefined()
  })
})

// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { UserEvent } from '@testing-library/user-event'
import { beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { Quiz } from '@/components/questions/quiz'
import { progressStore } from '@/lib/progress/store'
import { lessonProgress } from '@/lib/progress/utils'
import { reviewObjectives } from '@/lib/questions/utils'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { fixtureCourse } from '@/lib/testing/fixture-course'

beforeAll(stubBrowser)

const lesson = fixtureCourse().modules[0]?.lessons[0]
if (!lesson) throw new Error('The fixture course has no lesson')

const lessonKey = { courseId: 'garden-basics', lessonId: 'parts-of-a-plant' }
const saved = () => lessonProgress(progressStore.getState(), lessonKey).quiz

const show = ({ hasExam = false } = {}) => {
  render(
    <Quiz
      lessonKey={lessonKey}
      questions={lesson.quiz}
      objectives={reviewObjectives(lesson, 'en')}
      hasExam={hasExam}
      terms={[]}
      sources={[]}
      locale='en'
    />,
  )
  return userEvent.setup()
}

const answer = async (user: UserEvent, choices: Record<string, string>) => {
  for (const [id, choice] of Object.entries(choices))
    await user.click(
      within(screen.getByRole('group', { name: `Question ${id}?` })).getByText(
        `Choice ${choice}`,
      ),
    )
}

/** What the live regions hold, and a screen reader has said. */
const spoken = () =>
  [...document.querySelectorAll('[aria-live]')]
    .map((region) => region.textContent)
    .filter((text) => text !== '')

describe('Quiz', () => {
  beforeEach(() => progressStore.getState().resetCourse(lessonKey.courseId))

  it('says the bar belongs to the course, and names an exam only if there is one', () => {
    show()
    expect(screen.getByText(/80%.*This course sets that bar/)).toBeDefined()
    expect(document.body.textContent).not.toMatch(/exam/i)
  })

  it('says the bar is not the one of the exam', () => {
    show({ hasExam: true })
    expect(
      screen.getByText(/It isn’t the passing score of the real exam/),
    ).toBeDefined()
  })

  it('explains each answer at once, and nothing about the others', async () => {
    const user = show()
    await answer(user, { q1: 'b' })
    expect(spoken()).toEqual(['Not correct'])
    for (const id of ['a', 'b', 'c', 'd'])
      expect(screen.getAllByText(`Reason ${id}`)).toHaveLength(1)
    expect(document.activeElement).toBe(
      screen.getByRole('group', { name: 'Why, option by option' }),
    )
    expect(saved()).toBeUndefined()
  })

  it('keeps the first answer, since the score counts it', async () => {
    const user = show()
    await answer(user, { q1: 'b' })
    expect(screen.queryByRole('button', { name: /again/i })).toBeNull()
    expect(screen.queryByRole('group', { name: 'Question q1?' })).toBeNull()
  })

  it('names the questions left once the reader has started', async () => {
    const user = show()
    expect(screen.queryByText(/also answer/)).toBeNull()
    await answer(user, { q1: 'a', q3: 'a' })
    expect(
      screen.getByText('To see your score, also answer: 2, 4, 5.'),
    ).toBeDefined()
    await answer(user, { q2: 'a' })
    expect(
      screen.getByText('To see your score, also answer: 4, 5.'),
    ).toBeDefined()
  })

  it('finishes the lesson at the bar with the last answer, and saves the score', async () => {
    const user = show()
    await answer(user, { q1: 'a', q2: 'a', q3: 'a', q5: 'b', q4: 'a' })

    const score = screen.getByText('4 of 5 correct, 80%')
    expect(score.closest('[aria-live="polite"]')).not.toBeNull()
    expect(
      screen.getByText('Lesson done. You reached the 80% bar.'),
    ).toBeDefined()
    // The score does not take the reader away from the last explanation.
    expect(document.activeElement?.textContent).toContain('Reason a')
    expect(saved()).toEqual({ best: 0.8, attempts: 1 })
    expect(screen.getAllByText('Reason a')).toHaveLength(5)
    expect(screen.getByText('Good. Correct answers: 4 of 4')).toBeDefined()
    expect(screen.getByText('To review. Correct answers: 0 of 1')).toBeDefined()
    expect(screen.queryByText(/also answer/)).toBeNull()
  })

  it('says what to review below the bar, with a way back for every objective', async () => {
    const user = show()
    await answer(user, { q1: 'b', q2: 'b', q3: 'a', q4: 'a', q5: 'b' })
    expect(
      screen.getByText(/Review what you missed and take the quiz again/),
    ).toBeDefined()
    // The second objective has no check in the text, and still gets its link.
    expect(
      screen.getAllByRole('link').map((link) => link.getAttribute('href')),
    ).toEqual(['#section-root', '#section-stem', '#section-root'])
  })

  it('can be taken again without losing the best score', async () => {
    const user = show()
    await answer(user, { q1: 'a', q2: 'a', q3: 'a', q4: 'a', q5: 'a' })
    await user.click(
      screen.getByRole('button', { name: 'Take the quiz again' }),
    )
    expect(document.activeElement).toBe(
      screen.getByRole('heading', { name: 'Question q1?' }),
    )
    expect(document.body.textContent).not.toMatch(/Reason|correct, /)

    await answer(user, { q1: 'b', q2: 'b', q3: 'b', q4: 'b', q5: 'b' })
    expect(
      screen.getByText(/stays done because of your best score, 100%/),
    ).toBeDefined()
    expect(screen.getByText('Best score: 100%. Attempts: 2.')).toBeDefined()
  })
})

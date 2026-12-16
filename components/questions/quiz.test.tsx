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
      within(
        screen.getByRole('radiogroup', { name: `Question ${id}?` }),
      ).getByText(`Choice ${choice}`),
    )
}

/** What the live regions hold, and a screen reader has said. */
const spoken = () =>
  [...document.querySelectorAll('[aria-live]')]
    .map((region) => region.textContent)
    .filter((text) => text !== '')

const submit = (user: UserEvent) =>
  user.click(screen.getByRole('button', { name: 'See my score' }))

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

  it('names the questions without an answer and goes to the first', async () => {
    const user = show()
    await answer(user, { q1: 'a', q3: 'a' })
    await submit(user)

    const list = 'Questions still to answer: 2, 4, 5.'
    expect(screen.getAllByText(list)).toHaveLength(2)
    expect(spoken()).toEqual([list])
    expect(document.activeElement).toBe(
      screen.getByRole('heading', { name: 'Question q2?' }),
    )
    expect(
      screen.getAllByText('Choose an option to see the result.'),
    ).toHaveLength(3)
    expect(saved()).toBeUndefined()

    await answer(user, { q2: 'a' })
    expect(screen.getByText('Questions still to answer: 4, 5.')).toBeDefined()
    expect(spoken()).toEqual([])
  })

  it('keeps explanations for the end', async () => {
    const user = show()
    await answer(user, { q1: 'b' })
    expect(screen.queryByText('Reason b')).toBeNull()
  })

  it('finishes the lesson at the bar, saves the score and explains every question', async () => {
    const user = show()
    await answer(user, { q1: 'a', q2: 'a', q3: 'a', q4: 'a', q5: 'b' })
    await submit(user)

    expect(screen.getByText('4 of 5 correct, 80%')).toBeDefined()
    expect(
      screen.getByText('Lesson done. You reached the 80% bar.'),
    ).toBeDefined()
    expect(document.activeElement).toBe(
      screen.getByRole('region', { name: 'Your result' }),
    )
    expect(saved()).toEqual({ best: 0.8, attempts: 1 })
    expect(screen.getAllByText('Reason a')).toHaveLength(5)
    expect(screen.getByText('Good. Correct answers: 4 of 4')).toBeDefined()
    expect(screen.getByText('To review. Correct answers: 0 of 1')).toBeDefined()
  })

  it('announces one result, not one per question', async () => {
    const user = show()
    await answer(user, { q1: 'a', q2: 'a', q3: 'a', q4: 'a', q5: 'a' })
    await submit(user)
    expect(spoken()).toHaveLength(1)
  })

  it('says what to review below the bar, with a way back for every objective', async () => {
    const user = show()
    await answer(user, { q1: 'b', q2: 'b', q3: 'a', q4: 'a', q5: 'b' })
    await submit(user)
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
    await submit(user)
    await user.click(
      screen.getByRole('button', { name: 'Take the quiz again' }),
    )
    expect(document.activeElement).toBe(
      screen.getByRole('heading', { name: 'Question q1?' }),
    )
    for (const radio of screen.getAllByRole('radio'))
      expect(radio.getAttribute('aria-checked')).toBe('false')

    await answer(user, { q1: 'b', q2: 'b', q3: 'b', q4: 'b', q5: 'b' })
    await submit(user)
    expect(
      screen.getByText(/stays done because of your best score, 100%/),
    ).toBeDefined()
    expect(screen.getByText('Best score: 100%. Attempts: 2.')).toBeDefined()
  })
})

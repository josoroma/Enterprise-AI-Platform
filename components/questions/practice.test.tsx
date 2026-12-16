// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { Practice } from '@/components/questions/practice'
import { progressStore } from '@/lib/progress/store'
import { lessonProgress } from '@/lib/progress/utils'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { fixtureCourse } from '@/lib/testing/fixture-course'

beforeAll(stubBrowser)

const lesson = fixtureCourse().modules[0]?.lessons[0]
if (!lesson) throw new Error('The fixture course has no lesson')

const lessonKey = { courseId: 'garden-basics', lessonId: 'parts-of-a-plant' }
const saved = () => lessonProgress(progressStore.getState(), lessonKey).practice

const show = () => {
  render(
    <Practice
      lessonKey={lessonKey}
      questions={lesson.practice}
      terms={lesson.terms}
      sources={[]}
      locale='es'
    />,
  )
  const item = screen
    .getByRole('heading', { name: '¿Pregunta p2?' })
    .closest('li')
  if (!item) throw new Error('The question is not in the list')
  return { user: userEvent.setup(), question: within(item) }
}

describe('Practice', () => {
  beforeEach(() => progressStore.getState().resetCourse(lessonKey.courseId))

  it('saves a wrong answer, and the right one after a retry', async () => {
    const { user, question } = show()
    expect(screen.getByText('Respondidas bien: 0 de 4')).toBeDefined()

    await user.click(question.getByText('Opción b'))
    expect(saved()).toEqual({ p2: 'wrong' })
    expect(screen.getByText('Respondidas bien: 0 de 4')).toBeDefined()

    await user.click(
      question.getByRole('button', { name: 'Intentar otra vez' }),
    )
    await user.click(question.getByText('Opción a'))
    expect(saved()).toEqual({ p2: 'right' })
    expect(screen.getByText('Respondidas bien: 1 de 4')).toBeDefined()
    expect(question.getByText(/Ya la respondió bien/)).toBeDefined()
  })

  it('keeps the solved mark after a later miss', async () => {
    const { user, question } = show()
    await user.click(question.getByText('Opción a'))
    await user.click(
      question.getByRole('button', { name: 'Intentar otra vez' }),
    )
    await user.click(question.getByText('Opción b'))
    expect(question.getByText('Incorrecto')).toBeDefined()
    expect(screen.getByText('Respondidas bien: 1 de 4')).toBeDefined()
    expect(question.getByText(/Ya la respondió bien/)).toBeDefined()
  })

  it('offers a hint until the question is answered', async () => {
    const { user, question } = show()
    const hint = question.getByText('Piense en la raíz.').closest('details')
    expect(hint?.open).toBe(false)
    await user.click(question.getByText('Ver una pista'))
    expect(hint?.open).toBe(true)

    await user.click(question.getByText('Opción a'))
    expect(question.queryByText('Ver una pista')).toBeNull()
  })

  it('answers each question on its own', async () => {
    const { user, question } = show()
    await user.click(question.getByText('Opción a'))
    expect(screen.getAllByText('Correcto')).toHaveLength(1)
    expect(screen.getAllByText('Opción a')).toHaveLength(4)
    expect(screen.getAllByText('Motivo a')).toHaveLength(1)
  })
})

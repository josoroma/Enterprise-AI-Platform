// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, beforeEach, expect, test } from 'vitest'

import { CourseProgress } from '@/components/course/course-progress'
import { progressStore } from '@/lib/progress/store'
import { stubPopover } from '@/lib/testing/browser-stubs'

const OTHER = { courseId: 'other', lessonId: 'one' }

beforeAll(stubPopover)

beforeEach(() => {
  progressStore.setState({ courses: {} })
  const { recordQuiz } = progressStore.getState()
  recordQuiz({ courseId: 'garden', lessonId: 'one' }, 1)
  recordQuiz(OTHER, 1)
})

const open = async () => {
  render(<CourseProgress courseId='garden' locale='en' />)
  const erase = screen.getByRole('button', { name: 'Erase my progress' })
  await userEvent.click(erase)
  const dialog = await screen.findByRole('alertdialog', {
    name: 'Erase your progress in this course?',
  })
  return { erase, dialog }
}

const saved = () => Object.keys(progressStore.getState().courses)

test('keeping the progress erases nothing and returns focus', async () => {
  const { erase } = await open()
  const keep = screen.getByRole('button', { name: 'Keep it' })
  await waitFor(() => expect(document.activeElement).toBe(keep))
  await userEvent.keyboard('{Enter}')
  await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
  expect(saved()).toEqual(['garden', 'other'])
  expect(document.activeElement).toBe(erase)
})

test('Escape erases nothing', async () => {
  await open()
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
  expect(saved()).toEqual(['garden', 'other'])
})

test('confirming erases this course only, says so and keeps focus', async () => {
  const { erase, dialog } = await open()
  const confirm = [...dialog.querySelectorAll('button')].at(-1)
  expect(confirm?.textContent).toBe('Erase my progress')
  if (confirm) await userEvent.click(confirm)
  await waitFor(() => expect(saved()).toEqual(['other']))
  expect(
    await screen.findByText('Your progress in this course was erased.'),
  ).toHaveProperty('ariaLive', 'polite')
  await waitFor(() => expect(document.activeElement).toBe(erase))
  expect(erase.getAttribute('aria-disabled')).toBe('true')
})

test('there is nothing to erase before the reader starts', () => {
  progressStore.setState({ courses: {} })
  render(<CourseProgress courseId='garden' locale='es' />)
  expect(
    screen
      .getByRole('button', { name: 'Borrar mi progreso' })
      .getAttribute('aria-disabled'),
  ).toBe('true')
})

test('the warning names the practice exam only when there is one', async () => {
  const { dialog } = await open()
  expect(dialog.textContent).not.toContain('exam')
  cleanup()
  render(<CourseProgress courseId='garden' hasExam locale='en' />)
  await userEvent.click(
    screen.getByRole('button', { name: 'Erase my progress' }),
  )
  const warning = await screen.findByRole('alertdialog')
  expect(warning.textContent).toContain('your attempts at the practice exam')
})

// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react'
import { prerender } from 'react-dom/static'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import { CourseView } from '@/components/course/course-view'
import { ExamRules } from '@/components/exam/exam-rules'
import { ExamView } from '@/components/exam/exam-view'
import { examPaper } from '@/lib/exam/utils'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { progressStore } from '@/lib/progress/store'
import { stubPopover } from '@/lib/testing/browser-stubs'
import {
  bankCourse,
  examCourse,
  fixtureCourse,
} from '@/lib/testing/fixture-course'

// The version Next.js uses in the app folder, instead of the one for pages/.
vi.mock('next/dynamic', async () => {
  const { default: dynamic } = await import('next/dist/shared/lib/app-dynamic')
  return { default: dynamic }
})

const course = examCourse()

beforeAll(stubPopover)
beforeEach(() => progressStore.setState({ courses: {} }))

describe('the page of an exam, before any script runs', () => {
  const textOf = async (locale: Locale) => {
    const { prelude } = await prerender(
      <ExamView course={course} exam={course.exam} locale={locale} />,
    )
    const page = document.createElement('div')
    page.innerHTML = await new Response(prelude).text()
    return page
  }

  it('says what to expect, with the numbers of this course', async () => {
    const page = await textOf('en')
    expect(page.querySelectorAll('h1')).toHaveLength(1)
    expect(page.querySelector('h1')?.textContent).toBe('Garden exam')
    expect(page.textContent).toContain('There are 5 questions')
    expect(page.textContent).toContain(
      '4 multiple choice, with one right answer',
    )
    expect(page.textContent).toContain('1 multiple response, with two or more')
    expect(page.textContent).toContain('gives you 20 minutes')
    const rows = [...page.querySelectorAll('tbody tr')].map((row) =>
      [...row.children].map((cell) => cell.textContent),
    )
    expect(rows).toEqual([
      ['The ground', '60%', '3'],
      ['The harvest', '40%', '2'],
    ])
  })

  it.each([
    ['single', 'Every question is multiple choice', 'multiple response'],
    ['multiple', 'Every question is multiple response', 'multiple choice'],
  ] as const)(
    'explains only the type there is when all are %s',
    (type, says, leavesOut) => {
      const questions = course.exam.questions.filter(
        (question) => question.type === type,
      )
      const { container } = render(
        <ExamRules
          paper={examPaper(course, { ...course.exam, questions }, 'en')}
          locale='en'
        />,
      )
      expect(container.textContent).toContain(says)
      expect(container.textContent).not.toContain(leavesOut)
    },
  )

  it('says how a bank of questions and its situations work', () => {
    const bank = bankCourse()
    const { container } = render(
      <ExamRules paper={examPaper(bank, bank.exam, 'en')} locale='en' />,
    )
    expect(container.textContent).toContain('The questions come in 2 groups')
    expect(container.textContent).toContain(
      'Each attempt takes 5 of the 10 questions there are',
    )
    // How many of each type an attempt has changes with the draw.
    expect(container.textContent).toContain('There are two types of question')
  })

  it.each(LOCALES)(
    'names no provider and shows no question in %s',
    async (locale) => {
      const { textContent } = await textOf(locale)
      expect(textContent).not.toMatch(/AWS|Amazon|AIF|Question e|Pregunta e/)
    },
  )

  it.each(LOCALES)(
    'claims nothing about the real exam that the course does not say in %s',
    async (locale) => {
      const { textContent } = await textOf(locale)
      expect(textContent).not.toMatch(/guide|guía|scale|escala/i)
    },
  )
})

describe('the practice exam on the page of its course', () => {
  const link = () => screen.getByRole('link', { name: /exam|last result/i })
  const show = () => render(<CourseView course={course} locale='en' />)

  it('comes after the modules', () => {
    show()
    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)
    expect(headings).toEqual(['Course map', 'Garden exam', 'Your progress'])
    expect(link().textContent).toBe('Go to the practice exam')
    expect(link().getAttribute('href')).toMatch(
      /^\/en\/garden-basics\/practice-exam/,
    )
  })

  it('counts the questions of an attempt, not those of the bank', () => {
    render(<CourseView course={bankCourse()} locale='en' />)
    expect(screen.getByText(/^5 new questions/)).toBeDefined()
    expect(screen.queryByText(/^10 new questions/)).toBeNull()
  })

  it('changes with what the reader has done', () => {
    show()
    const { startExam, finishExam } = progressStore.getState()
    const key = { courseId: course.id, started: 1000 }
    act(() => startExam(key, { clock: 'off', feedback: 'end' }))
    expect(link().textContent).toBe('Continue the exam')
    expect(screen.getByText(/haven’t submitted/)).toBeDefined()
    act(() =>
      finishExam(key, () => ({
        day: '2026-12-15',
        right: 4,
        total: 5,
        areas: {},
      })),
    )
    expect(link().textContent).toBe('See your last result')
    expect(screen.getByText('Best score: 4 of 5, 80%.')).toBeDefined()
  })

  it('is part of what the reader is told before erasing', async () => {
    show()
    act(() =>
      progressStore
        .getState()
        .startExam(
          { courseId: course.id, started: 1000 },
          { clock: 'off', feedback: 'end' },
        ),
    )
    act(() => screen.getByRole('button', { name: 'Erase my progress' }).click())
    const dialog = await screen.findByRole('alertdialog')
    expect(dialog.textContent).toContain('practice exam')
  })

  it('is not there for a course without one', () => {
    render(<CourseView course={fixtureCourse()} locale='en' />)
    expect(screen.queryByText(/practice exam/i)).toBeNull()
  })
})

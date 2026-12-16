// @vitest-environment jsdom
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { UserEvent } from '@testing-library/user-event'
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import { Exam } from '@/components/exam/exam'
import type { ExamPaper } from '@/lib/exam/types'
import { attemptOrder, examPaper } from '@/lib/exam/utils'
import type { Locale } from '@/lib/i18n/types'
import { PROGRESS_KEY } from '@/lib/progress/constants'
import { createProgressStore, progressStore } from '@/lib/progress/store'
import { examProgress } from '@/lib/progress/utils'
import { stubPopover } from '@/lib/testing/browser-stubs'
import { bankCourse, examCourse } from '@/lib/testing/fixture-course'

const course = examCourse()
const paperIn = (locale: Locale) => examPaper(course, course.exam, locale)
const order = (number: number) => attemptOrder(paperIn('en'), number)
const saved = () => examProgress(progressStore.getState(), course.id)

const show = (locale: Locale = 'en', paper: ExamPaper = paperIn(locale)) =>
  render(<Exam paper={paper} rules={null} areas={null} locale={locale} />)

/** The same store in another tab, which shares nothing but the storage. */
const openTab = async () => {
  const tab = createProgressStore()
  await tab.persist.rehydrate()
  return tab.getState()
}
/** What the storage event does here after that tab saves. */
const hearOfIt = () => act(() => progressStore.persist.rehydrate())
const keyHere = () => ({
  courseId: course.id,
  started: saved().attempt?.started ?? -1,
})

const button = (name: string | RegExp) => screen.getByRole('button', { name })
const heading = (name: string | RegExp) => screen.getByRole('heading', { name })

const option = (name: string | RegExp) => screen.getByRole('checkbox', { name })
const EXPLAIN = 'Explain each answer right away'

/** An attempt that keeps every explanation for the end, like the real exam. */
const start = async () => {
  const user = userEvent.setup()
  const page = show()
  await user.click(option(EXPLAIN))
  await user.click(button('Start the exam'))
  return { user, page }
}

/** Answers the question on the page, right or wrong. */
const choose = async (user: UserEvent, right: boolean) => {
  const many = screen.queryAllByRole('checkbox').length > 0
  const choices = right ? ['a', ...(many ? ['b'] : [])] : many ? 'de' : 'd'
  for (const choice of choices)
    await user.click(screen.getByText(`Choice ${choice}`))
}

const submit = async (user: UserEvent) => {
  await user.click(button('Submit the exam'))
  const dialog = await screen.findByRole('alertdialog')
  await user.click(within(dialog).getByRole('button', { name: 'Submit' }))
}

/** Answers every question, wrong the ones with these ids, and submits. */
const takeExam = async (user: UserEvent, wrong: string[] = []) => {
  const questions = order(saved().attempt?.number ?? 1)
  for (const [index, question] of questions.entries()) {
    await choose(user, !wrong.includes(question.id))
    if (index < questions.length - 1) await user.click(button('Next'))
  }
  await submit(user)
}

beforeAll(stubPopover)
beforeEach(async () => {
  progressStore.setState({ courses: {} })
  await progressStore.persist.rehydrate()
})
afterEach(() => vi.restoreAllMocks())

describe('before saved progress has loaded', () => {
  it('offers no start, since an attempt may be open', async () => {
    const loaded = vi
      .spyOn(progressStore.persist, 'hasHydrated')
      .mockReturnValue(false)
    show()
    expect(heading('Before you start')).toBeDefined()
    expect(screen.getByText(/^Looking for an exam in progress/)).toBeDefined()
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.queryByRole('checkbox')).toBeNull()

    loaded.mockRestore()
    await act(() => progressStore.persist.rehydrate())
    expect(button('Start the exam')).toBeDefined()
    expect(screen.queryByText(/^Looking for/)).toBeNull()
  })
})

describe('taking the exam', () => {
  it('shows one question at a time and takes focus to each', async () => {
    const { user } = await start()
    expect(document.activeElement).toBe(heading('Question 1 of 5'))
    const [first, second] = order(1)
    expect(heading(first?.prompt ?? '')).toBeDefined()
    await user.click(button('Next'))
    expect(document.activeElement).toBe(heading('Question 2 of 5'))
    expect(heading(second?.prompt ?? '')).toBeDefined()
    expect(screen.queryByText(first?.prompt ?? '')).toBeNull()
    await user.click(button('Previous'))
    expect(document.activeElement).toBe(heading('Question 1 of 5'))
  })

  it('says nothing about right and wrong before the end', async () => {
    const { user } = await start()
    await choose(user, false)
    expect(document.body.textContent).not.toMatch(/Correct|wrong|Reason/i)
  })

  it('keeps an answer, and lets the reader change it', async () => {
    const { user } = await start()
    await choose(user, false)
    await user.click(button('Next'))
    await user.click(button('Previous'))
    const id = order(1)[0]?.id ?? ''
    expect(saved().attempt?.answers[id]).toContain('d')
    await user.click(screen.getByText('Choice c'))
    expect(saved().attempt?.answers[id]).toContain('c')
  })

  it('says on the map what each question has, and jumps to it', async () => {
    const { user } = await start()
    await choose(user, true)
    await user.click(button('Mark for review'))
    const map = within(screen.getByRole('toolbar', { name: 'All questions' }))
    const first = map.getByRole('button', {
      name: 'Question 1, answered, marked for review',
    })
    expect(first.getAttribute('aria-current')).toBe('true')
    await user.click(map.getByRole('button', { name: /^Question 4, not/ }))
    expect(document.activeElement).toBe(heading('Question 4 of 5'))
    expect(first.getAttribute('aria-current')).toBeNull()
    expect(screen.getByText('Answered: 1')).toBeDefined()
    expect(screen.getByText('Not answered: 4')).toBeDefined()
  })

  it('takes the mark off a question', async () => {
    const { user } = await start()
    await user.click(button('Mark for review'))
    expect(saved().attempt?.flagged).toEqual([order(1)[0]?.id])
    await user.click(button('Mark for review'))
    expect(saved().attempt?.flagged).toEqual([])
  })

  it('tells a multiple response with too few or too many options', async () => {
    const { user } = await start()
    const number = order(1).findIndex((item) => item.type === 'multiple') + 1
    await user.click(button(new RegExp(`^Question ${number},`)))
    const wrongCount = `Question ${number}, incomplete or with too many options`
    await user.click(screen.getByText('Choice a'))
    expect(button(wrongCount)).toBeDefined()
    await user.click(screen.getByText('Choice e'))
    expect(button(`Question ${number}, answered`)).toBeDefined()
    expect(screen.queryByText(/^Remove/)).toBeNull()

    await user.click(screen.getByText('Choice c'))
    expect(button(wrongCount)).toBeDefined()
    const extra = screen.getByText('Remove 1.')
    expect(extra.getAttribute('aria-live')).toBe('polite')
    expect(screen.getByRole('group').getAttribute('aria-describedby')).toBe(
      extra.closest('p')?.id,
    )
  })

  it('goes on after a reload and in the other edition', async () => {
    const { user, page } = await start()
    await choose(user, true)
    await user.click(button('Mark for review'))
    await user.click(button('Next'))
    page.unmount()
    // A reload empties the memory, not the storage.
    const text = localStorage.getItem(PROGRESS_KEY) ?? ''
    progressStore.setState({ courses: {} })
    localStorage.setItem(PROGRESS_KEY, text)
    await progressStore.persist.rehydrate()
    show('es')
    expect(heading('Pregunta 2 de 5')).toBeDefined()
    expect(button('Pregunta 1, respondida, marcada para revisar')).toBeDefined()
    // Coming back to a page is no reason to move focus.
    expect(document.activeElement).toBe(document.body)
  })
})

describe('an exam that explains each answer', () => {
  const study = async () => {
    const user = userEvent.setup()
    const page = show()
    await user.click(button('Start the exam'))
    return { user, page }
  }
  const review = () =>
    screen.getByRole('group', { name: 'Why, option by option' })

  it('is what a reader gets without asking, and has no clock', async () => {
    show()
    const checked = (name: string | RegExp) =>
      option(name).getAttribute('aria-checked')
    expect([checked(EXPLAIN), checked(/clock/)]).toEqual(['true', 'false'])
    act(() => option(EXPLAIN).click())
    expect([checked(EXPLAIN), checked(/clock/)]).toEqual(['false', 'true'])
    expect(screen.getByText(/You can change your answers/)).toBeDefined()
    act(() => option(EXPLAIN).click())
    act(() => button('Start the exam').click())
    expect(screen.queryByRole('timer')).toBeNull()
    expect(saved().attempt).toMatchObject({ feedback: 'instant', clock: 'off' })
  })

  it('says at once whether the answer is right, why, and where it is taught', async () => {
    const { user } = await study()
    await choose(user, false)
    expect(screen.getByText('Not correct')).toBeDefined()
    expect(document.activeElement).toBe(review())
    expect(review().textContent).toContain('Reason a')
    const lesson = order(1)[0]?.lessonId
    expect(
      screen.getByText(
        lesson === 'watering' ? 'Watering' : 'Parts of a plant',
        { exact: false },
      ),
    ).toBeDefined()

    await user.click(button('Next'))
    expect(screen.queryByText('Not correct')).toBeNull()
    await choose(user, true)
    expect(screen.getByText('Correct')).toBeDefined()
    const map = within(screen.getByRole('toolbar', { name: 'All questions' }))
    expect(map.getByRole('button', { name: 'Question 1, wrong' })).toBeDefined()
    expect(map.getByRole('button', { name: 'Question 2, right' })).toBeDefined()
    for (const count of ['Right: 1', 'Wrong: 1', 'Not answered: 3'])
      expect(screen.getByText(count)).toBeDefined()
    expect(screen.queryByText(/^Answered:/)).toBeNull()
  })

  it('keeps an explained answer, and shows it again without moving focus', async () => {
    const { user, page } = await study()
    await choose(user, false)
    await user.click(button('Next'))
    await user.click(button('Previous'))
    expect(document.activeElement).toBe(heading('Question 1 of 5'))
    expect(review()).toBeDefined()
    expect(screen.queryByRole('button', { name: /^Choice/ })).toBeNull()
    page.unmount()
    show()
    expect(review()).toBeDefined()
    expect(document.activeElement).toBe(document.body)
  })

  it('lists what the explanations on the page cite, and only then', async () => {
    const cited = paperIn('en')
    const [first] = order(1)
    const user = userEvent.setup()
    show('en', {
      ...cited,
      sources: course.sources,
      questions: cited.questions.map((question) => ({
        ...question,
        options: question.options.map((item) =>
          question.id === first?.id && item.id === 'a'
            ? { ...item, why: 'Reason a.[^botany]' }
            : item,
        ),
      })),
    })
    await user.click(button('Start the exam'))
    expect(screen.queryByText('Botany notes')).toBeNull()
    await choose(user, true)
    expect(screen.getByText('Botany notes')).toBeDefined()
    expect(within(review()).getByRole('link').getAttribute('href')).toBe(
      '#source-botany',
    )
    await user.click(button('Next'))
    expect(screen.queryByText('Botany notes')).toBeNull()
  })

  it('gives the same result at the end', async () => {
    const { user } = await study()
    await takeExam(user, ['e1'])
    expect(heading('4 of 5 correct, 80%')).toBeDefined()
    expect(saved().history).toMatchObject([{ right: 4, total: 5 }])
  })
})

describe('an exam with situations and more questions than it asks', () => {
  const bank = bankCourse()
  const paper = examPaper(bank, bank.exam, 'en')
  const begin = async () => {
    const user = userEvent.setup()
    show('en', paper)
    await user.click(button('Start the exam'))
    return user
  }

  it('shows the situation of each question, with its code as code', async () => {
    const user = await begin()
    const items = attemptOrder(paper, 1)
    expect(items).toHaveLength(5)
    for (const [index, item] of items.entries()) {
      const { title = '' } =
        paper.scenarios.find(({ id }) => id === item.scenarioId) ?? {}
      const region = screen.getByRole('region', { name: new RegExp(title) })
      expect(region.textContent).not.toContain('`')
      expect(region.querySelector('code')?.textContent).toBe(
        item.scenarioId === 'market' ? 'sell' : undefined,
      )
      if (index < items.length - 1) await user.click(button('Next'))
    }
  })

  it('grades the questions of the attempt, and names each situation in the review', async () => {
    const user = await begin()
    const items = attemptOrder(paper, 1)
    for (const index of items.keys()) {
      await choose(user, true)
      if (index < items.length - 1) await user.click(button('Next'))
    }
    await submit(user)
    expect(heading('5 of 5 correct, 100%')).toBeDefined()
    const shown = paper.scenarios.flatMap(({ title }) =>
      screen.queryAllByText(title),
    )
    expect(shown).toHaveLength(5)
  })
})

describe('an exam that changed since the answers were saved', () => {
  const without = (questionId: string, optionId: string): ExamPaper => {
    const paper = paperIn('en')
    return {
      ...paper,
      questions: paper.questions.map((question) => ({
        ...question,
        options: question.options.filter(
          (option) => question.id !== questionId || option.id !== optionId,
        ),
      })),
    }
  }

  it('does not count an option the page cannot show', async () => {
    const { user, page } = await start()
    const at = order(1).findIndex((item) => item.type === 'multiple')
    await user.click(button(new RegExp(`^Question ${at + 1},`)))
    await user.click(screen.getByText('Choice a'))
    await user.click(screen.getByText('Choice e'))
    page.unmount()

    show('en', without(order(1)[at]?.id ?? '', 'e'))
    expect(button(/^Question \d, incomplete/)).toBeDefined()
    expect(screen.getByRole('group').textContent).toContain('1 of 2')
    await user.click(screen.getByText('Choice b'))
    expect(button(`Question ${at + 1}, answered`)).toBeDefined()
    expect(screen.queryByText(/^Remove/)).toBeNull()
    expect(saved().attempt?.answers[order(1)[at]?.id ?? '']).toEqual(['a', 'b'])
  })

  it('takes a question left with nothing chosen as not answered', async () => {
    const { user, page } = await start()
    const at = order(1).findIndex((item) => item.type === 'single')
    await user.click(button(new RegExp(`^Question ${at + 1},`)))
    await user.click(screen.getByText('Choice d'))
    expect(button(`Question ${at + 1}, answered`)).toBeDefined()
    page.unmount()

    show('en', without(order(1)[at]?.id ?? '', 'd'))
    expect(button(`Question ${at + 1}, not answered`)).toBeDefined()
    await submit(user)
    expect(screen.queryByText('Not correct')).toBeNull()
    expect(screen.getAllByText('Not answered')).toHaveLength(5)
  })

  it('keeps the score an attempt was submitted with', async () => {
    const { user, page } = await start()
    await takeExam(user, ['e1'])
    await user.click(button('Take the exam again'))
    await user.click(button('Start attempt 2'))
    await takeExam(user, ['e5'])
    page.unmount()

    const paper = paperIn('en')
    show('en', {
      ...paper,
      areas: paper.areas.map((area) =>
        area.id === 'ground' ? { ...area, total: 2 } : area,
      ),
      questions: paper.questions.filter((question) => question.id !== 'e1'),
    })
    expect(heading('4 of 5 correct, 80%')).toBeDefined()
    expect(screen.getAllByText('4 of 5, 80%')).toHaveLength(2)
    const areas = within(screen.getByRole('region', { name: 'Result by area' }))
    expect(areas.getByText('3 of 3, 100%')).toBeDefined()
    expect(screen.getByRole('radio', { name: 'All (4)' })).toBeDefined()
  })
})

describe('submitting', () => {
  it('says what is missing, and goes back on the safest answer', async () => {
    const { user } = await start()
    await choose(user, true)
    await user.click(button('Submit the exam'))
    const dialog = await screen.findByRole('alertdialog', {
      name: 'Submit the exam?',
    })
    expect(dialog.textContent).toContain('Not answered: 4.')
    const keep = within(dialog).getByRole('button', { name: 'Keep answering' })
    await waitFor(() => expect(document.activeElement).toBe(keep))
    await user.keyboard('{Enter}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    expect(saved()).toMatchObject({ attempt: { finished: false }, history: [] })
  })

  it('gives the result overall and by area, with what to review', async () => {
    const { user } = await start()
    await takeExam(user, ['e1', 'e4', 'e5'])
    const result = await screen.findByRole('heading', {
      name: '2 of 5 correct, 40%',
    })
    expect(document.activeElement).toBe(result)

    const areas = screen.getByRole('region', { name: 'Result by area' })
    expect(
      within(areas)
        .getAllByRole('listitem')
        .map((area) => area.textContent),
    ).toEqual(['The ground2 of 3, 67%', 'The harvest0 of 2, 0%Lowest result'])

    const lessons = within(
      screen.getByRole('region', { name: 'Lessons to review' }),
    )
    const [ground, harvest] = lessons
      .getAllByRole('heading', { level: 3 })
      .map((area) => area.closest('li')?.textContent)
    expect(ground).toBe('The groundParts of a plantMissed: 1')
    expect(harvest).toBe('The harvestWatering In preparationMissed: 2')
    expect(
      lessons
        .getByRole('link', { name: 'Parts of a plant' })
        .getAttribute('href'),
    ).toMatch(/^\/en\/garden-basics\/soil\/parts-of-a-plant/)

    expect(saved().history).toMatchObject([
      { number: 1, right: 2, total: 5, areas: { harvest: { right: 0 } } },
    ])
  })

  it('explains every question, or only the missed or marked ones', async () => {
    const { user } = await start()
    await user.click(button('Mark for review'))
    const marked = order(1)[0]?.id ?? ''
    const wrong = order(1)[2]?.id ?? ''
    await takeExam(user, [wrong])
    const prompts = () =>
      screen
        .getAllByRole('heading', { level: 3, name: /^Question e/ })
        .map((item) => item.textContent)
    // What was missed is what a reader came to see.
    expect(prompts()).toEqual([`Question ${wrong}?`])
    expect(screen.getByText('Reason a')).toBeDefined()
    await user.click(screen.getByRole('radio', { name: 'Marked (1)' }))
    expect(prompts()).toEqual([`Question ${marked}?`])
    await user.click(screen.getByRole('radio', { name: 'All (5)' }))
    expect(prompts()).toEqual(order(1).map((item) => item.prompt))
  })

  it('keeps the filter for a reader who comes back from a lesson', async () => {
    const { user, page } = await start()
    await takeExam(user, ['e1'])
    const chosen = () =>
      screen
        .getAllByRole('radio')
        .find((item) => item.getAttribute('aria-checked') === 'true')
        ?.textContent
    expect(chosen()).toBe('Missed (1)')
    await user.click(screen.getByRole('radio', { name: 'All (5)' }))
    page.unmount()
    show()
    expect(chosen()).toBe('All (5)')
  })

  it('says so when there is nothing to filter', async () => {
    const { user } = await start()
    await takeExam(user)
    expect(
      screen
        .getByRole('radio', { name: 'All (5)' })
        .getAttribute('aria-checked'),
    ).toBe('true')
    await user.click(screen.getByRole('radio', { name: 'Missed (0)' }))
    expect(screen.getByText('You didn’t miss any questions.')).toBeDefined()
    expect(screen.queryByText('Lowest result')).toBeNull()
    expect(screen.queryByText('Lessons to review')).toBeNull()
  })

  it('tells an empty question from a wrong one', async () => {
    const { user } = await start()
    await choose(user, false)
    await submit(user)
    expect(await screen.findAllByText('Not answered')).toHaveLength(4)
    expect(screen.getAllByText('Not correct')).toHaveLength(1)
  })
})

describe('another attempt', () => {
  it('starts clean in another order, and remembers the result', async () => {
    const { user } = await start()
    await user.click(button('Mark for review'))
    await takeExam(user, ['e1'])
    await user.click(button('Take the exam again'))
    expect(document.activeElement).toBe(heading('Before you start'))
    expect(screen.getByText('4 of 5, 80%')).toBeDefined()
    // Nothing is lost until the new attempt starts.
    await user.click(button('Back to the result'))
    expect(document.activeElement).toBe(heading('4 of 5 correct, 80%'))

    await user.click(button('Take the exam again'))
    await user.click(button('Start attempt 2'))
    expect(screen.getByText('Not answered: 5')).toBeDefined()
    expect(screen.getByText('Marked for review: 0')).toBeDefined()
    const ids = (number: number) => order(number).map((item) => item.id)
    expect(ids(2)).not.toEqual(ids(1))
    expect(heading(order(2)[0]?.prompt ?? '')).toBeDefined()

    await takeExam(user)
    expect(heading('5 of 5 correct, 100%')).toBeDefined()
    expect(
      screen.getByText('In your previous attempt: 2 of 3, 67%'),
    ).toBeDefined()
    const attempts = screen.getByRole('region', { name: 'Your attempts' })
    expect(
      within(attempts)
        .getAllByRole('listitem')
        .map((item) => item.textContent?.includes('Best')),
    ).toEqual([true, false])
  })
})

describe('the clock', () => {
  const tick = (seconds: number) =>
    act(() => vi.advanceTimersByTimeAsync(seconds * 1000))
  const left = () => screen.getByRole('timer').firstChild?.textContent
  const hide = (hidden: boolean) => {
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue(
      hidden ? 'hidden' : 'visible',
    )
    act(() => void document.dispatchEvent(new Event('visibilitychange')))
  }
  const startClock = () => {
    const page = show()
    act(() => option(EXPLAIN).click())
    act(() => button('Start the exam').click())
    return page
  }

  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => void vi.useRealTimers())

  it('counts down and saves nothing while it does', async () => {
    startClock()
    const write = vi.spyOn(Storage.prototype, 'setItem')
    await tick(90)
    expect(left()).toBe('18:30')
    expect(write).not.toHaveBeenCalled()
    expect(saved().attempt?.seconds).toBe(0)
    act(() => button('Next').click())
    expect(write).toHaveBeenCalledTimes(1)
    expect(saved().attempt?.seconds).toBe(90)
  })

  it('stops and saves when the page goes out of view', async () => {
    startClock()
    await tick(30)
    hide(true)
    expect(saved().attempt?.seconds).toBe(30)
    await tick(600)
    hide(false)
    await tick(5)
    expect(left()).toBe('19:25')
  })

  it('is saved when the reader leaves the page', async () => {
    const page = startClock()
    await tick(42)
    page.unmount()
    expect(saved().attempt?.seconds).toBe(42)
    expect(localStorage.getItem(PROGRESS_KEY)).toContain('"seconds":42')
    show()
    expect(left()).toBe('19:18')
  })

  it('speaks at ten, five and one minute, and is no live region', async () => {
    startClock()
    const spoken = () =>
      [...document.querySelectorAll('[aria-live]')]
        .map((region) => region.textContent)
        .join('')
    expect(screen.getByRole('timer').closest('[aria-live]')).toBeNull()
    await tick(599)
    expect(spoken()).toBe('')
    await tick(1)
    expect(spoken()).toBe('Time left: less than 10 minutes.')
    await tick(300)
    expect(spoken()).toBe('Time left: less than 5 minutes.')
  })

  it('is saved when the browser puts the page away', async () => {
    startClock()
    await tick(30)
    act(() => void window.dispatchEvent(new Event('pagehide')))
    expect(saved().attempt?.seconds).toBe(30)
    await tick(600)
    act(() => void window.dispatchEvent(new Event('pageshow')))
    await tick(5)
    expect(left()).toBe('19:25')
  })

  it('follows another tab that is ahead on the same attempt', async () => {
    startClock()
    await tick(30)
    const there = await openTab()
    there.changeExam(keyHere(), (attempt) => ({ ...attempt, seconds: 300 }))
    await hearOfIt()
    await tick(10)
    expect(left()).toBe('14:50')
  })

  it('counts the time since the last answer when submitting', async () => {
    startClock()
    act(() => screen.getByText('Choice a').click())
    await tick(7 * 60)
    expect(saved().attempt?.seconds).toBe(0)
    act(() => button('Submit the exam').click())
    await tick(1)
    act(() => button('Submit').click())
    expect(screen.getByText(/You used 7 of 20 minutes/)).toBeDefined()
  })

  // The back button can bring back a page from before the progress was erased.
  it('takes no time from an erased attempt with the same number', async () => {
    startClock()
    await tick(600)
    const there = await openTab()
    there.resetCourse(course.id)
    there.startExam(
      { courseId: course.id, started: Date.now() },
      { clock: 'shown', feedback: 'end' },
    )
    await hearOfIt()
    expect(left()).toBe('20:00')
    await tick(5)
    act(() => button('Next').click())
    expect(saved().attempt).toMatchObject({ number: 1, seconds: 5 })
  })

  it('can be hidden and still warns', async () => {
    startClock()
    act(() => button('Hide the clock').click())
    expect(screen.queryByRole('timer')).toBeNull()
    await tick(600)
    expect(
      screen.getByText('Time left: less than 10 minutes.').className,
    ).not.toContain('sr-only')
    act(() => button('Show the clock').click())
    expect(left()).toBe('10:00')
  })

  it('can be left out', async () => {
    show()
    act(() => option(EXPLAIN).click())
    act(() => option(/clock/).click())
    act(() => button('Start the exam').click())
    expect(screen.queryByRole('timer')).toBeNull()
    expect(screen.queryByRole('button', { name: /clock/ })).toBeNull()
    await tick(3600)
    act(() => button('Next').click())
    expect(saved().attempt).toMatchObject({ clock: 'off', seconds: 0 })
    expect(screen.queryByRole('alertdialog')).toBeNull()
  })

  it('asks once when time runs out, and takes answers after that', async () => {
    startClock()
    act(() => screen.getByText('Choice a').click())
    await tick(20 * 60)
    const dialog = screen.getByRole('alertdialog', { name: 'Time is up' })
    await tick(1)
    act(() => within(dialog).getByRole('button', { name: /Keep/ }).click())
    await tick(5)
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(screen.getByText(/Time is up\. You can submit now/)).toBeDefined()
    expect(Object.keys(saved().attempt?.answers ?? {})).toHaveLength(1)

    act(() => button('Next').click())
    act(() => screen.getByText('Choice a').click())
    expect(Object.keys(saved().attempt?.answers ?? {})).toHaveLength(2)
    await tick(600)
    expect(screen.queryByRole('alertdialog')).toBeNull()

    act(() => button('Submit the exam').click())
    await tick(1)
    act(() => button('Submit').click())
    expect(
      screen.getByText(/Time ran out \(20 minutes\) before you submitted/),
    ).toBeDefined()
  })
})

describe('the dialog that opens when time runs out', () => {
  const tick = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))
  const answer = (name: string) =>
    act(() =>
      within(screen.getByRole('alertdialog', { name: 'Time is up' }))
        .getByRole('button', { name })
        .click(),
    )
  /** Takes focus to a button of the question and waits for the dialog. */
  const runOut = async (focused: string | RegExp) => {
    show()
    act(() => option(EXPLAIN).click())
    act(() => button('Start the exam').click())
    act(() => button(focused).focus())
    await tick(20 * 60 * 1000)
  }

  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => void vi.useRealTimers())

  it('takes no tap that was on its way to the page', async () => {
    await runOut('Next')
    answer('Submit')
    await tick(600)
    answer('Keep answering')
    expect(saved().attempt?.finished).toBe(false)

    await tick(600)
    answer('Submit')
    expect(saved().attempt?.finished).toBe(true)
    expect(heading('0 of 5 correct, 0%')).toBeDefined()
  })

  it('can be answered after the clock of the device goes back', async () => {
    await runOut('Next')
    vi.setSystemTime(Date.now() - 3600 * 1000)
    await tick(2000)
    answer('Keep answering')
    await tick(1000)
    expect(screen.queryByRole('alertdialog')).toBeNull()
  })

  it('gives focus back, or to the question when its place is gone', async () => {
    await runOut('Hide the clock')
    await tick(2000)
    answer('Keep answering')
    await tick(1000)
    expect(document.activeElement).toBe(heading('Question 1 of 5'))

    act(() => button('Submit the exam').focus())
    act(() => button('Submit the exam').click())
    await tick(1000)
    act(() => button('Keep answering').click())
    await tick(1000)
    expect(document.activeElement).toBe(button('Submit the exam'))
  })

  it('leaves a reader who was on the question where they were', async () => {
    await runOut('Next')
    await tick(2000)
    answer('Keep answering')
    await tick(1000)
    expect(document.activeElement).toBe(button('Next'))
  })
})

describe('two tabs on the same exam', () => {
  it('shows here the result of the attempt submitted there', async () => {
    const { user } = await start()
    await choose(user, true)
    const text = localStorage.getItem(PROGRESS_KEY) ?? ''
    const there = JSON.parse(text)
    const exam = there.state.courses[course.id].exam
    exam.attempt.finished = true
    exam.history = [
      { number: 1, day: '2026-12-15', right: 1, total: 5, areas: {} },
    ]
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(there))
    // This tab has not heard of it yet, and its answer comes too late.
    await user.click(screen.getByText('Choice c'))
    expect(heading('1 of 5 correct, 20%')).toBeDefined()
    expect(saved().history).toHaveLength(1)
  })

  it('grades an answer given there that this one has not heard of', async () => {
    const { user } = await start()
    const { changeExam } = await openTab()
    changeExam(keyHere(), (attempt) => ({ ...attempt, answers: { e1: ['a'] } }))
    expect(saved().attempt?.answers).toEqual({})
    await submit(user)
    expect(heading('1 of 5 correct, 20%')).toBeDefined()
  })

  it('shows the result of an attempt started there', async () => {
    const { user } = await start()
    await takeExam(user)
    await user.click(button('Take the exam again'))
    const there = await openTab()
    there.startExam(
      { courseId: course.id, started: Date.now() },
      { clock: 'off', feedback: 'end' },
    )
    await hearOfIt()
    expect(heading('Question 1 of 5')).toBeDefined()
    await submit(user)
    expect(heading('0 of 5 correct, 0%')).toBeDefined()
    expect(screen.queryByText('Before you start')).toBeNull()
  })
})

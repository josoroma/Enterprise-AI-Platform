import { describe, expect, it } from 'vitest'

import { PROGRESS_KEY, PROGRESS_VERSION } from '@/lib/progress/constants'
import type { ExamAttempt } from '@/lib/progress/schema'
import { createProgressStore } from '@/lib/progress/store'
import { countDone, examProgress, lessonProgress } from '@/lib/progress/utils'

const memory = (initial: Record<string, string> = {}) => {
  const data = new Map(Object.entries(initial))
  return {
    data,
    getItem: (name: string) => data.get(name) ?? null,
    setItem: (name: string, value: string) => void data.set(name, value),
    removeItem: (name: string) => void data.delete(name),
  }
}

const saved = (courses: unknown, version = PROGRESS_VERSION) => ({
  [PROGRESS_KEY]: JSON.stringify({ state: { courses }, version }),
})

const key = { courseId: 'course-a', lessonId: 'lesson-1' }

describe('progress store', () => {
  it('starts empty until it is told to load, so static pages match', async () => {
    const store = createProgressStore(
      memory(saved({ 'course-a': { lessons: { 'lesson-1': {} } } })),
    )
    expect(store.getState().courses).toEqual({})
    await store.persist.rehydrate()
    expect(store.getState().courses['course-a']).toBeDefined()
  })

  it('keeps courses apart', () => {
    const store = createProgressStore(memory())
    store.getState().recordQuiz(key, 0.9)
    store.getState().recordQuiz({ ...key, courseId: 'course-b' }, 0.2)
    expect(countDone(store.getState(), 'course-a', ['lesson-1'])).toBe(1)
    expect(countDone(store.getState(), 'course-b', ['lesson-1'])).toBe(0)
    store.getState().resetCourse('course-b')
    expect(Object.keys(store.getState().courses)).toEqual(['course-a'])
  })

  it('remembers the best quiz score and counts attempts', () => {
    const store = createProgressStore(memory())
    store.getState().recordQuiz(key, 0.8)
    store.getState().recordQuiz(key, 0.4)
    expect(lessonProgress(store.getState(), key).quiz).toEqual({
      best: 0.8,
      attempts: 2,
    })
    expect(countDone(store.getState(), 'course-a', ['lesson-1'])).toBe(1)
  })

  it('keeps a practice question solved after a later miss', () => {
    const store = createProgressStore(memory())
    store.getState().recordPractice(key, 'question', true)
    store.getState().recordPractice(key, 'question', false)
    expect(lessonProgress(store.getState(), key).practice).toEqual({
      question: 'right',
    })
  })

  it('writes the version, and reads back what it wrote', async () => {
    const storage = memory()
    const store = createProgressStore(storage)
    store.getState().visitLesson(key.courseId, '/course-a/module/lesson-1/')
    store.getState().recordCard(key, 'card', true)
    store.getState().recordPractice(key, 'question', false)
    const written = JSON.parse(storage.data.get(PROGRESS_KEY) ?? '{}')
    expect(written.version).toBe(PROGRESS_VERSION)

    const again = createProgressStore(storage)
    await again.persist.rehydrate()
    expect(again.getState().courses).toEqual(store.getState().courses)
  })

  it('keeps progress saved by another version of the app', async () => {
    const courses = {
      'course-a': {
        lastPath: '/course-a/module/lesson-1/',
        lessons: { 'lesson-1': { quiz: { best: 1, attempts: 2 } } },
      },
    }
    const store = createProgressStore(memory(saved(courses, 0)))
    await store.persist.rehydrate()
    const course = store.getState().courses['course-a']
    expect(course?.lastPath).toBe('/course-a/module/lesson-1/')
    expect(course?.lessons['lesson-1']?.quiz?.best).toBe(1)
  })

  // Two tabs on different versions would answer each other's save for ever.
  it.each([PROGRESS_VERSION - 1, PROGRESS_VERSION + 1])(
    'loads progress saved by version %i without saving it back',
    async (version) => {
      const courses = { 'course-a': { added: 'later', lessons: {} } }
      const storage = memory(saved(courses, version))
      const before = storage.data.get(PROGRESS_KEY)
      const store = createProgressStore(storage)
      await store.persist.rehydrate()
      expect(Object.keys(store.getState().courses)).toEqual(['course-a'])
      expect(storage.data.get(PROGRESS_KEY)).toBe(before)
    },
  )

  it('drops a damaged lesson and keeps the others', async () => {
    const store = createProgressStore(
      memory(
        saved({
          'course-a': {
            lessons: {
              broken: { quiz: { best: 'high' } },
              'lesson-1': { cards: { one: 'known' } },
            },
          },
        }),
      ),
    )
    await store.persist.rehydrate()
    expect(
      Object.keys(store.getState().courses['course-a']?.lessons ?? {}),
    ).toEqual(['lesson-1'])
  })

  it('survives unreadable storage', async () => {
    const store = createProgressStore(memory({ [PROGRESS_KEY]: '{oops' }))
    await store.persist.rehydrate()
    expect(store.getState().courses).toEqual({})
  })
})

describe('a practice exam in the store', () => {
  const attempt = { courseId: 'course-a', started: 1000 }
  const later = { courseId: 'course-a', started: 2000 }
  const result = { day: '2026-12-15', right: 1, total: 2, areas: {} }
  const answer = (id: string, option: string) => (current: ExamAttempt) => ({
    ...current,
    answers: { ...current.answers, [id]: [option] },
  })
  const examOf = (store: ReturnType<typeof createProgressStore>) =>
    examProgress(store.getState(), 'course-a')

  it('comes back as it was left, beside the lessons of its course', async () => {
    const storage = memory()
    const store = createProgressStore(storage)
    store.getState().recordQuiz(key, 1)
    store
      .getState()
      .startExam(attempt, { clock: 'hidden', feedback: 'instant' })
    store.getState().changeExam(attempt, (current) => ({
      ...current,
      questionId: 'e2',
      answers: { e1: ['a'], e2: ['b', 'c'] },
      flagged: ['e2'],
      seconds: 75.5,
    }))

    const again = createProgressStore(storage)
    await again.persist.rehydrate()
    expect(examOf(again)).toEqual({
      attempt: {
        number: 1,
        started: 1000,
        finished: false,
        clock: 'hidden',
        feedback: 'instant',
        questionId: 'e2',
        answers: { e1: ['a'], e2: ['b', 'c'] },
        flagged: ['e2'],
        seconds: 75.5,
      },
      history: [],
    })
    expect(lessonProgress(again.getState(), key).quiz?.best).toBe(1)
  })

  it('keeps what the result shows for the next visit', async () => {
    const storage = memory()
    const store = createProgressStore(storage)
    store.getState().startExam(attempt, { clock: 'off', feedback: 'end' })
    store.getState().finishExam(attempt, () => result)
    store.getState().filterExam(attempt, 'flagged')

    const again = createProgressStore(storage)
    await again.persist.rehydrate()
    expect(examOf(again).attempt?.filter).toBe('flagged')
  })

  it('goes away with the progress of its course', () => {
    const store = createProgressStore(memory())
    store.getState().startExam(attempt, { clock: 'shown', feedback: 'end' })
    store
      .getState()
      .startExam(
        { ...attempt, courseId: 'course-b' },
        { clock: 'shown', feedback: 'end' },
      )
    store.getState().resetCourse('course-a')
    expect(examOf(store)).toEqual({ history: [] })
    expect(examProgress(store.getState(), 'course-b').attempt?.number).toBe(1)
  })

  // Neither tab has heard of the other: no storage event has arrived.
  it('keeps the answers of two tabs open at the same time', async () => {
    const storage = memory()
    const first = createProgressStore(storage)
    first.getState().startExam(attempt, { clock: 'shown', feedback: 'end' })
    const second = createProgressStore(storage)
    await second.persist.rehydrate()

    second.getState().changeExam(attempt, answer('e1', 'a'))
    first.getState().changeExam(attempt, answer('e2', 'b'))
    second.getState().recordQuiz(key, 1)
    expect(examOf(second).attempt?.answers).toEqual({ e1: ['a'], e2: ['b'] })

    first.getState().recordCard(key, 'card', true)
    expect(lessonProgress(first.getState(), key).quiz?.best).toBe(1)
  })

  it('does not let a tab write on an attempt that another tab closed', async () => {
    const storage = memory()
    const first = createProgressStore(storage)
    first.getState().startExam(attempt, { clock: 'shown', feedback: 'end' })
    const second = createProgressStore(storage)
    await second.persist.rehydrate()

    second.getState().finishExam(attempt, () => result)
    first.getState().finishExam(attempt, () => ({ ...result, right: 0 }))
    expect(examOf(first).history).toEqual([{ ...result, number: 1 }])

    second.getState().startExam(later, { clock: 'shown', feedback: 'end' })
    first.getState().changeExam(attempt, answer('e1', 'a'))
    expect(examOf(first).attempt).toMatchObject({ number: 2, answers: {} })
  })

  it('goes on in memory when the browser keeps refusing to save', () => {
    const storage = {
      ...memory(saved({ 'course-a': { lessons: {} } })),
      setItem: () => {},
    }
    const store = createProgressStore(storage)
    store.getState().startExam(attempt, { clock: 'shown', feedback: 'end' })
    store.getState().changeExam(attempt, answer('e1', 'a'))
    store.getState().changeExam(attempt, answer('e2', 'b'))
    expect(examOf(store).attempt?.answers).toEqual({ e1: ['a'], e2: ['b'] })
  })

  // What the back button does with a page the browser kept.
  it('loads again only what another tab saved, or memory would be lost', async () => {
    const storage = memory(saved({ 'course-b': { lessons: {} } }))
    const full = { ...storage, setItem: () => {} }
    const store = createProgressStore(full)
    await store.persist.rehydrate()
    store.getState().startExam(attempt, { clock: 'shown', feedback: 'end' })
    store.getState().changeExam(attempt, answer('e1', 'a'))
    await store.persist.rehydrate()
    expect(store.persist.hasHydrated()).toBe(true)
    expect(examOf(store).attempt?.answers).toEqual({ e1: ['a'] })

    storage.data.delete(PROGRESS_KEY)
    await store.persist.rehydrate()
    expect(store.getState().courses).toEqual({})
  })
})

// Exactly what version 2 wrote, when every attempt explained itself at the end.
it('explains at once in an attempt that version 2 left open', async () => {
  const open = {
    number: 2,
    started: 1000,
    finished: false,
    clock: 'hidden',
    questionId: 'e2',
    answers: { e1: ['a'] },
    flagged: ['e1'],
    seconds: 61,
  }
  const courses = { 'course-a': { lessons: {}, exam: { attempt: open } } }
  const storage = memory({
    [PROGRESS_KEY]: JSON.stringify({ state: { courses }, version: 2 }),
  })
  const store = createProgressStore(storage)
  await store.persist.rehydrate()
  expect(store.getState().courses['course-a']?.exam?.attempt).toEqual({
    ...open,
    feedback: 'instant',
  })
})

// Exactly what version 1 wrote, before there were practice exams.
it('loads everything that version 1 saved', async () => {
  const courses = {
    'course-a': {
      lastPath: '/course-a/module/lesson-1/',
      lessons: {
        'lesson-1': {
          practice: { p1: 'right', p2: 'wrong' },
          cards: { c1: 'known', c2: 'again' },
          quiz: { best: 0.8, attempts: 3 },
        },
      },
    },
  }
  const storage = memory({
    [PROGRESS_KEY]: JSON.stringify({ state: { courses }, version: 1 }),
  })
  const store = createProgressStore(storage)
  await store.persist.rehydrate()
  expect(store.getState().courses).toEqual(courses)

  store
    .getState()
    .startExam(
      { courseId: 'course-a', started: 1000 },
      { clock: 'shown', feedback: 'end' },
    )
  const written = JSON.parse(storage.data.get(PROGRESS_KEY) ?? '{}')
  expect(written.version).toBe(PROGRESS_VERSION)
  expect(written.state.courses['course-a']).toMatchObject(courses['course-a'])
})

import { persist } from 'zustand/middleware'
import type { PersistStorage } from 'zustand/middleware'
import { createStore } from 'zustand/vanilla'

import { PROGRESS_KEY, PROGRESS_VERSION } from '@/lib/progress/constants'
import type { Progress, ProgressStore, TextStorage } from '@/lib/progress/types'
import {
  changeAttempt,
  filterAttempt,
  finishAttempt,
  parseProgress,
  startAttempt,
  updateExam,
  updateLesson,
} from '@/lib/progress/utils'

/** localStorage that gives up quietly when it is full or blocked. */
export const browserStorage: TextStorage = {
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value)
    } catch {
      // The course still works; this visit's progress is just not kept.
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name)
    } catch {
      // Nothing was saved, so there is nothing to remove.
    }
  },
}

/**
 * Converts old data while reading it. persist's own `migrate` also saves the
 * result, and two tabs on different versions of the app would answer each
 * other's save without end.
 */
const progressStorage = (storage: TextStorage) => {
  // What this tab last found in storage. Reading it again after a save also
  // covers a full or blocked storage, which keeps the text from before.
  let seen: string | null = null
  const read = (): Progress => {
    seen = storage.getItem(PROGRESS_KEY)
    return parseProgress(seen)
  }
  const persisted: PersistStorage<Progress> = {
    // Without news, the memory stays: it may hold what could not be saved.
    getItem: () =>
      storage.getItem(PROGRESS_KEY) === seen
        ? null
        : { state: read(), version: PROGRESS_VERSION },
    setItem: (name, value) => {
      storage.setItem(name, JSON.stringify(value))
      seen = storage.getItem(name)
    },
    removeItem: (name) => storage.removeItem(name),
  }
  return {
    persisted,
    /**
     * The progress a change starts from. Every save writes all of it, so a tab
     * that has not heard of another tab's save yet would undo it.
     */
    latest: (progress: Progress): Progress => {
      const text = storage.getItem(PROGRESS_KEY)
      return text === null || text === seen ? progress : read()
    },
  }
}

/**
 * Progress, keyed by course id. It starts empty on the server and in the first
 * client render; `useProgressHydration` loads what was saved.
 */
export const createProgressStore = (storage: TextStorage = browserStorage) => {
  const { persisted, latest } = progressStorage(storage)
  return createStore<ProgressStore>()(
    persist(
      (replace) => {
        const set = (change: (progress: Progress) => Progress) =>
          replace((state) => change(latest(state)))
        return {
          courses: {},
          visitLesson: (courseId, path) =>
            set((state) => ({
              courses: {
                ...state.courses,
                [courseId]: {
                  ...(state.courses[courseId] ?? { lessons: {} }),
                  lastPath: path,
                },
              },
            })),
          recordPractice: (key, questionId, right) =>
            set((state) =>
              updateLesson(state, key, (lesson) => ({
                ...lesson,
                practice: {
                  ...lesson.practice,
                  // Once solved, it stays solved: a later try takes nothing away.
                  [questionId]:
                    right || lesson.practice[questionId] === 'right'
                      ? 'right'
                      : 'wrong',
                },
              })),
            ),
          recordCard: (key, cardId, known) =>
            set((state) =>
              updateLesson(state, key, (lesson) => ({
                ...lesson,
                cards: { ...lesson.cards, [cardId]: known ? 'known' : 'again' },
              })),
            ),
          recordQuiz: (key, score) =>
            set((state) =>
              updateLesson(state, key, (lesson) => ({
                ...lesson,
                quiz: {
                  best: Math.max(score, lesson.quiz?.best ?? 0),
                  attempts: (lesson.quiz?.attempts ?? 0) + 1,
                },
              })),
            ),
          startExam: ({ courseId, started }, settings) =>
            set((state) =>
              updateExam(state, courseId, (exam) =>
                startAttempt(exam, started, settings),
              ),
            ),
          changeExam: ({ courseId, started }, change) =>
            set((state) =>
              updateExam(state, courseId, (exam) =>
                changeAttempt(exam, started, change),
              ),
            ),
          finishExam: ({ courseId, started }, grade) =>
            set((state) =>
              updateExam(state, courseId, (exam) =>
                finishAttempt(exam, started, grade),
              ),
            ),
          filterExam: ({ courseId, started }, filter) =>
            set((state) =>
              updateExam(state, courseId, (exam) =>
                filterAttempt(exam, started, filter),
              ),
            ),
          resetCourse: (courseId) =>
            set((state) => ({
              courses: Object.fromEntries(
                Object.entries(state.courses).filter(([id]) => id !== courseId),
              ),
            })),
        }
      },
      {
        name: PROGRESS_KEY,
        version: PROGRESS_VERSION,
        storage: persisted,
        skipHydration: true,
        partialize: ({ courses }) => ({ courses }),
      },
    ),
  )
}

export const progressStore = createProgressStore()

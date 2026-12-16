// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

import { AboutView } from '@/components/course/about-view'
import { CourseView } from '@/components/course/course-view'
import { HomeView } from '@/components/course/home-view'
import { ModuleView } from '@/components/course/module-view'
import type { Course, Module } from '@/lib/content/schema'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { progressStore } from '@/lib/progress/store'
import { fixtureCourse, serving } from '@/lib/testing/fixture-course'

const EXAM_WORDS =
  /examen|\bexam\b|certific|\bAWS\b|AIF|\bpesos?\b|\bweights?\b/i

const LESSON = '/garden-basics/soil/parts-of-a-plant/'
const inEdition = (path: string, locale: Locale) =>
  locale === 'es' ? path : `/en${path}`

const firstModule = (course: Course): Module => {
  const unit = course.modules[0]
  if (!unit) throw new Error('The course has no module')
  return unit
}

/** The same course with weights, a fact, and a module that has no weight. */
const weightedCourse = (): Course => {
  const course = serving('any')
  const soil = firstModule(course)
  return {
    ...course,
    facts: [
      {
        label: { es: 'Duración', en: 'Length' },
        value: { es: 'Dos tardes', en: 'Two afternoons' },
        source: 'botany',
      },
    ],
    blueprint: {
      title: { es: 'Plan de la huerta', en: 'Garden plan' },
      version: '3',
      source: 'botany',
      areas: [
        {
          id: 'ground',
          title: { es: 'La tierra', en: 'The ground' },
          weight: 40,
          tasks: [
            { id: 'any', text: { es: 'Cavar bien.', en: 'Dig well.' } },
            { id: 'other', text: { es: 'Otra tarea.', en: 'Other task.' } },
          ],
        },
        {
          id: 'harvest',
          title: { es: 'La cosecha', en: 'The harvest' },
          weight: 60,
          tasks: [{ id: 'pick', text: { es: 'Recoger.', en: 'Pick.' } }],
        },
      ],
    },
    modules: [
      {
        ...soil,
        area: 'ground',
        keepLearning: [
          {
            title: { es: 'Soil: a primer', en: 'Soil: a primer' },
            lang: 'en',
            publisher: 'Test press',
            url: 'https://example.com/soil',
            note: { es: 'Léalo después.', en: 'Read it next.' },
            accessed: '2026-12-15',
          },
        ],
      },
      {
        ...soil,
        id: 'tools',
        title: { es: 'Las herramientas', en: 'The tools' },
        lessons: [],
      },
    ],
  }
}

const textOf = (view: ReactElement): string => {
  const page = document.createElement('div')
  page.innerHTML = renderToStaticMarkup(view)
  return page.textContent
}

const internalLinks = (): string[] =>
  screen
    .getAllByRole('link')
    .flatMap((link) => link.getAttribute('href') ?? [])
    .filter((href) => href.startsWith('/'))

// next.config.ts sets this for the app; links are written with it.
beforeEach(() => {
  vi.stubEnv('__NEXT_TRAILING_SLASH', 'true')
})

afterEach(() => {
  vi.unstubAllEnvs()
  progressStore.setState({ courses: {} })
})

describe.each(LOCALES)('in %s', (locale) => {
  const isEnglish = locale === 'en'
  const readOn = isEnglish
    ? 'Accessed December 15, 2026.'
    : 'Leída el 15 de diciembre de 2026.'
  const views = () => {
    const course = fixtureCourse()
    return {
      home: <HomeView catalog={[course]} locale={locale} />,
      catalog: (
        <HomeView
          catalog={[course, { ...course, id: 'second' }]}
          locale={locale}
        />
      ),
      course: <CourseView course={course} locale={locale} />,
      module: (
        <ModuleView
          course={course}
          module={firstModule(course)}
          locale={locale}
        />
      ),
      about: <AboutView catalog={[course]} locale={locale} />,
    }
  }

  test.each(['home', 'catalog', 'course', 'module', 'about'] as const)(
    '%s has one h1 and links only inside its edition',
    (name) => {
      render(views()[name])
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
      const links = name === 'about' ? [] : internalLinks()
      if (name !== 'about') expect(links.length).toBeGreaterThan(0)
      for (const href of links) {
        expect(href.startsWith('/en/')).toBe(isEnglish)
        expect(href.endsWith('/')).toBe(true)
      }
    },
  )

  test.each(['home', 'catalog', 'course', 'module'] as const)(
    '%s says nothing about exams for a course without one',
    (name) => {
      expect(textOf(views()[name])).not.toMatch(EXAM_WORDS)
    },
  )

  test.each(['home', 'course', 'module'] as const)(
    '%s never links a planned lesson',
    (name) => {
      render(views()[name])
      expect(internalLinks().join(' ')).not.toContain('watering')
    },
  )

  test('home shows the only course with its modules', () => {
    render(views().home)
    expect(
      screen.getByRole('link', {
        name: isEnglish ? 'Gardening for beginners' : 'Huerta para empezar',
      }),
    ).toHaveProperty('pathname', inEdition('/garden-basics/', locale))
    expect(
      screen.getByRole('link', {
        name: isEnglish ? /The soil\s*1 of 2/ : /El suelo\s*1 de 2/,
      }),
    ).toHaveProperty('pathname', inEdition('/garden-basics/soil/', locale))
  })

  test('home shows several courses side by side, without their modules', () => {
    render(views().catalog)
    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: isEnglish ? 'Courses' : 'Cursos',
      }),
    ).toBeDefined()
    expect(screen.queryByText(isEnglish ? 'The soil' : 'El suelo')).toBeNull()
  })

  test('home and the course start at the first lesson', () => {
    for (const view of [views().home, views().course]) {
      const { unmount } = render(view)
      expect(
        screen.getByRole('link', {
          name: isEnglish ? 'Start the course' : 'Empezar el curso',
        }),
      ).toHaveProperty('pathname', inEdition(LESSON, locale))
      unmount()
    }
  })

  test('they continue from the last lesson opened, in this edition', () => {
    progressStore.getState().visitLesson('garden-basics', LESSON)
    render(views().course)
    expect(
      screen.getByRole('link', {
        name: isEnglish ? 'Continue the course' : 'Continuar el curso',
      }),
    ).toHaveProperty('pathname', inEdition(LESSON, locale))
  })

  test('the course lists its lessons and says which are not ready', () => {
    render(views().course)
    const map = screen.getByRole('region', {
      name: isEnglish ? 'Course map' : 'Mapa del curso',
    })
    expect(
      within(map).getByRole('link', {
        name: isEnglish ? /^Parts of a plant/ : /^Partes de una planta/,
      }),
    ).toHaveProperty('pathname', inEdition(LESSON, locale))
    const planned = within(map).getByText(isEnglish ? 'Watering' : 'El riego')
    expect(planned.closest('li')?.textContent).toContain(
      isEnglish ? 'In preparation' : 'En preparación',
    )
    expect(within(map).queryByRole('img')).toBeNull()
  })

  test('the course shows lesson titles without their markup', () => {
    const course = fixtureCourse()
    const soil = firstModule(course)
    const title = { es: 'La `raíz`', en: 'The `root`' }
    const lessons = soil.lessons.map((lesson) => ({ ...lesson, title }))
    const plan = soil.plan.map((item) => ({ ...item, title }))
    const modules = [{ ...soil, lessons, plan }]
    const text = textOf(
      <CourseView course={{ ...course, modules }} locale={locale} />,
    )
    expect(text).toContain(isEnglish ? 'The root' : 'La raíz')
    expect(text).not.toContain('`')
  })

  test('a passed quiz counts as a lesson done', () => {
    const key = { courseId: 'garden-basics', lessonId: 'parts-of-a-plant' }
    progressStore.getState().recordQuiz(key, 1)
    render(views().course)
    expect(screen.getByText(isEnglish ? '1 of 1' : '1 de 1')).toBeDefined()
    expect(screen.getByText(isEnglish ? 'Done' : 'Hecha')).toBeDefined()
  })

  test('a course without facts has no facts section', () => {
    render(views().course)
    expect(
      screen.queryByRole('region', {
        name: isEnglish ? 'Facts to plan with' : 'Datos para planificar',
      }),
    ).toBeNull()
  })

  test('weights draw the bar, and a module without one still appears', () => {
    render(<CourseView course={weightedCourse()} locale={locale} />)
    expect(screen.getByRole('img').getAttribute('aria-label')).toBe(
      isEnglish
        ? 'Weight of each area: The ground, 40%; The harvest, 60%'
        : 'Peso de cada área: La tierra, 40%; La cosecha, 60%',
    )
    const tools = screen.getByRole('link', {
      name: isEnglish ? 'The tools' : 'Las herramientas',
    })
    expect(tools.closest('li')?.textContent).toContain(
      isEnglish ? 'No weight of its own' : 'Sin peso propio',
    )
  })

  test('each fact links to its source', () => {
    render(<CourseView course={weightedCourse()} locale={locale} />)
    const facts = screen.getByRole('region', {
      name: isEnglish ? 'Facts to plan with' : 'Datos para planificar',
    })
    expect(facts.textContent).toContain(
      isEnglish ? 'Two afternoons' : 'Dos tardes',
    )
    expect(
      within(facts).getByRole('link', { name: /Botany notes/ }),
    ).toHaveProperty('href', 'https://example.com/botany')
  })

  test('a module shows what it covers and where to keep learning', () => {
    const course = weightedCourse()
    render(
      <ModuleView
        course={course}
        module={firstModule(course)}
        locale={locale}
      />,
    )
    const tasks = screen.getByRole('region', {
      name: isEnglish ? 'What this module covers' : 'Qué cubre este módulo',
    })
    expect(tasks.textContent).toContain(isEnglish ? 'Dig well.' : 'Cavar bien.')
    expect(tasks.textContent).not.toContain(
      isEnglish ? 'Other task.' : 'Otra tarea.',
    )
    const book = screen.getByRole('link', { name: /^Soil: a primer/ })
    expect(book).toHaveProperty('href', 'https://example.com/soil')
    expect(book.querySelector('[lang=en]')?.textContent).toBe('Soil: a primer')
    expect(book.closest('li')?.textContent).toContain(`Test press. ${readOn}`)
  })

  test('the weights and the tasks say when their source was read', () => {
    const course = weightedCourse()
    const views = [
      <CourseView key='course' course={course} locale={locale} />,
      <ModuleView
        key='module'
        course={course}
        module={firstModule(course)}
        locale={locale}
      />,
    ]
    for (const view of views) {
      const { unmount } = render(view)
      const blueprint = screen.getByRole('link', {
        name: isEnglish ? /^Garden plan/ : /^Plan de la huerta/,
      })
      const line = blueprint.closest('p')?.textContent
      expect(line).toContain(isEnglish ? ', version 3.' : ', versión 3.')
      expect(line).toContain(readOn)
      unmount()
    }
  })

  test('about names the sources of each course and when they were read', () => {
    render(views().about)
    const source = screen.getByRole('link', { name: /^Botany notes/ })
    expect(source).toHaveProperty('href', 'https://example.com/botany')
    expect(source.querySelector('[lang=en]')?.textContent).toBe('Botany notes')
    expect(source.closest('li')?.textContent).toContain(`Test press. ${readOn}`)
  })
})

test('a course with no written lessons says so instead of linking', () => {
  const course = fixtureCourse()
  const modules = course.modules.map((unit) => ({ ...unit, lessons: [] }))
  render(<CourseView course={{ ...course, modules }} locale='en' />)
  expect(screen.getByText('The lessons are in preparation.')).toBeDefined()
  expect(screen.queryByRole('link', { name: /the course$/ })).toBeNull()
  expect(screen.queryByText('Lessons done:')).toBeNull()
})

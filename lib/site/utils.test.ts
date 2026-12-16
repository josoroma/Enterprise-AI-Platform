import { describe, expect, test } from 'vitest'

import type { Course } from '@/lib/content/schema'
import { LOCALES } from '@/lib/i18n/constants'
import {
  ABOUT_TEXT,
  PROVIDER_NAMES,
  SITE_NAME,
  SITE_NAV,
  SITE_TEXT,
} from '@/lib/site/constants'
import {
  aboutMetadata,
  courseMetadata,
  examMetadata,
  homeMetadata,
  lessonMetadata,
  metaDescription,
  moduleMetadata,
  navCurrent,
  navHref,
  pageMetadata,
  siteMetadata,
  sitemapEntries,
  siteUrl,
} from '@/lib/site/utils'
import { examCourse, fixtureCourse } from '@/lib/testing/fixture-course'

const SITE = new URL('https://example.org/base/')

const firstLesson = (course: Course) => {
  const unit = course.modules[0]
  const lesson = unit?.lessons[0]
  if (!lesson) throw new Error('The fixture has no lesson')
  return { unit, lesson }
}

const navItem = (id: 'courses' | 'about') => {
  const item = SITE_NAV.find((entry) => entry.id === id)
  if (!item) throw new Error(`No ${id} link`)
  return item
}

describe('siteUrl', () => {
  test('is the project page when the workflow sets nothing', () => {
    expect(siteUrl(undefined, undefined).href).toBe(
      'https://josoroma.github.io/Enterprise-AI-Platform/',
    )
  })

  test('keeps a base path given without an origin', () => {
    expect(siteUrl(undefined, '/preview').href).toBe(
      'https://josoroma.github.io/preview/',
    )
  })

  test.each([undefined, '', '/'])(
    'has no folder on a domain of its own (%j)',
    (basePath) => {
      expect(siteUrl('https://example.org', basePath).href).toBe(
        'https://example.org/',
      )
    },
  )

  test('ends in one slash, however the base path is written', () => {
    for (const basePath of ['/base', '/base/', 'base'])
      expect(siteUrl('https://example.org', basePath).href).toBe(SITE.href)
  })
})

describe('metaDescription', () => {
  const named = { es: 'Un examen de AWS.', en: 'An AWS exam.' }
  const clean = { es: 'Una **idea** clara.', en: 'A **clear** idea.' }

  test('skips text that names a provider and drops the markup', () => {
    expect(metaDescription([named, clean], 'es')).toBe('Una idea clara.')
    expect(metaDescription([named, clean], 'en')).toBe('A clear idea.')
  })

  test('falls back to the site description', () => {
    expect(metaDescription([named], 'en')).toBe(SITE_TEXT.homeDescription.en)
  })

  test('the fallback itself names no provider', () => {
    for (const locale of LOCALES)
      expect(SITE_TEXT.homeDescription[locale]).not.toMatch(PROVIDER_NAMES)
  })
})

describe('page metadata', () => {
  test('each edition is its own canonical and lists both', () => {
    const page = { path: '/about/', title: 'T', description: 'D' }
    const languages = {
      es: '/about/',
      en: '/en/about/',
      'x-default': '/about/',
    }
    expect(pageMetadata({ ...page, locale: 'es' }).alternates).toEqual({
      canonical: '/about/',
      languages,
    })
    expect(pageMetadata({ ...page, locale: 'en' }).alternates).toEqual({
      canonical: '/en/about/',
      languages,
    })
  })

  test('a shared link shows the title, the language and the address', () => {
    const page = { path: '/about/', title: 'T', description: 'D' }
    const card = { type: 'website', siteName: SITE_NAME, description: 'D' }
    expect(pageMetadata({ ...page, locale: 'es' }).openGraph).toEqual({
      ...card,
      title: 'T',
      url: '/about/',
      locale: 'es_LA',
    })
    expect(pageMetadata({ ...page, locale: 'en' }).openGraph).toEqual({
      ...card,
      title: 'T',
      url: '/en/about/',
      locale: 'en_US',
    })
  })

  test('a shared link names no provider', () => {
    const page = { path: '/a/', description: 'D', locale: 'en' } as const
    expect(
      pageMetadata({ ...page, title: 'Amazon Bedrock' }).openGraph,
    ).toMatchObject({ title: SITE_NAME })
  })

  test('home writes its whole title, and the rest use the template', () => {
    expect(homeMetadata('en').title).toEqual({
      absolute: 'Free artificial intelligence courses · Enterprise AI Platform',
    })
    expect(aboutMetadata('es').title).toBe('Acerca de')
    expect(siteMetadata('es').title).toEqual({
      template: '%s · Enterprise AI Platform',
      default: 'Enterprise AI Platform',
    })
  })

  test('a course, a module and a lesson use their own text and address', () => {
    const course = fixtureCourse()
    const { unit, lesson } = firstLesson(course)
    expect(courseMetadata(course, 'en')).toMatchObject({
      title: 'Gardening for beginners',
      description: 'For first-timers.',
      alternates: { canonical: '/en/garden-basics/' },
    })
    expect(moduleMetadata(course, unit, 'es')).toMatchObject({
      title: 'El suelo',
      description: 'Qué hay bajo tierra.',
      alternates: { canonical: '/garden-basics/soil/' },
    })
    expect(lessonMetadata(course, unit, lesson, 'en')).toMatchObject({
      title: 'Parts of a plant',
      description: 'Root, stem and leaf.',
      alternates: { canonical: '/en/garden-basics/soil/parts-of-a-plant/' },
    })
  })

  test('a lesson title loses its markup in the tab and the shared link', () => {
    const course = fixtureCourse()
    const { unit, lesson } = firstLesson(course)
    const title = { es: 'Qué hace `riego`', en: 'What **water** does' }
    expect(
      lessonMetadata(course, unit, { ...lesson, title }, 'en'),
    ).toMatchObject({
      title: 'What water does',
      openGraph: { title: 'What water does' },
    })
  })

  test('a practice exam is described without naming a provider', () => {
    const course = examCourse()
    expect(examMetadata(course, course.exam, 'en')).toMatchObject({
      title: 'Garden exam',
      alternates: { canonical: '/en/garden-basics/practice-exam/' },
    })
    for (const locale of LOCALES)
      expect(examMetadata(course, course.exam, locale).description).not.toMatch(
        PROVIDER_NAMES,
      )
  })
})

describe('sitemapEntries', () => {
  const entries = sitemapEntries([fixtureCourse()], SITE)

  test('lists both editions of every page that exists, once', () => {
    const urls = entries.map((entry) => entry.url)
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls).toEqual(
      [
        '',
        'about/',
        'garden-basics/',
        'garden-basics/soil/',
        'garden-basics/soil/parts-of-a-plant/',
      ].flatMap((path) => [`${SITE.href}${path}`, `${SITE.href}en/${path}`]),
    )
  })

  test('adds the practice exam of a course that has one', () => {
    const urls = sitemapEntries([examCourse()], SITE).map((entry) => entry.url)
    expect(urls.slice(-2)).toEqual([
      `${SITE.href}garden-basics/practice-exam/`,
      `${SITE.href}en/garden-basics/practice-exam/`,
    ])
  })

  test('leaves out a lesson that is only planned', () => {
    expect(JSON.stringify(entries)).not.toContain('watering')
  })

  test('both editions name the same alternates, and Spanish is the default', () => {
    const [spanish, english] = entries.slice(-2)
    expect(spanish?.alternates).toEqual(english?.alternates)
    expect(spanish?.alternates?.languages).toEqual({
      es: spanish?.url,
      en: english?.url,
      'x-default': spanish?.url,
    })
  })

  test('home changed when the newest course did', () => {
    const older = { ...fixtureCourse(), id: 'older', reviewed: '2026-01-02' }
    const [home] = sitemapEntries([fixtureCourse(), older], SITE)
    expect(home?.lastModified).toBe('2026-12-15')
  })
})

describe('main navigation', () => {
  test('links stay in the edition', () => {
    expect(navHref(navItem('courses'), 'es')).toBe('/#courses')
    expect(navHref(navItem('courses'), 'en')).toBe('/en/#courses')
    expect(navHref(navItem('about'), 'en')).toBe('/en/about/')
  })

  test.each([
    ['/', 'page', undefined],
    ['/en', 'page', undefined],
    ['/en/', 'page', undefined],
    ['/about/', undefined, 'page'],
    ['/en/about', undefined, 'page'],
    ['/garden-basics/', 'true', undefined],
    ['/en/garden-basics/soil/', 'true', undefined],
  ])('on %s', (pathname, courses, about) => {
    expect(navCurrent(navItem('courses'), pathname)).toBe(courses)
    expect(navCurrent(navItem('about'), pathname)).toBe(about)
  })
})

test('all site text is written in both languages', () => {
  const texts = [
    ...Object.values(SITE_TEXT),
    ...SITE_NAV.map((item) => item.label),
    ...ABOUT_TEXT.flatMap((section) => [section.title, ...section.body]),
  ]
  for (const text of texts)
    for (const locale of LOCALES) expect(text[locale].trim()).not.toBe('')
})

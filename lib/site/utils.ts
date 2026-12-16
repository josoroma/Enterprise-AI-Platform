import type { Metadata, MetadataRoute } from 'next'

import {
  coursePath,
  examPath,
  lessonPath,
  modulePath,
} from '@/lib/catalog/utils'
import type { Course, Exam, Lesson, Module } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import { COURSE_TEXT } from '@/lib/course/constants'
import type { Locale, Localized } from '@/lib/i18n/types'
import { localePath, splitLocale } from '@/lib/i18n/utils'
import {
  DEFAULT_BASE_PATH,
  DEFAULT_ORIGIN,
  OPEN_GRAPH_LOCALES,
  PROVIDER_NAMES,
  SITE_NAME,
  SITE_TEXT,
} from '@/lib/site/constants'
import type { PageDetails, SiteNavItem } from '@/lib/site/types'

/** The address the site is published at, ending in a slash. */
export const siteUrl = (
  origin = process.env.PAGES_ORIGIN,
  basePath = process.env.PAGES_BASE_PATH,
): URL => {
  // The deploy workflow sets both, and its base path is empty on a domain of
  // its own. Without an origin the site is a local build of the project page.
  const base = origin ? (basePath ?? '') : basePath || DEFAULT_BASE_PATH
  const folder = base.replace(/^\/+|\/+$/g, '')
  return new URL(folder ? `/${folder}/` : '/', origin || DEFAULT_ORIGIN)
}

/** A path written as the Spanish edition has it, as a full address. */
const pageUrl = (path: string, locale: Locale, site: URL): string =>
  new URL(localePath(path, locale).slice(1), site).href

/** Both editions of a page, for search engines. Spanish is the default. */
const editions = (
  path: string,
  address: (path: string, locale: Locale) => string,
) => ({
  es: address(path, 'es'),
  en: address(path, 'en'),
  'x-default': address(path, 'es'),
})

/**
 * Text for a meta description, which must not name a provider: the first
 * candidate that does not, without its markup.
 */
export const metaDescription = (
  candidates: Localized[],
  locale: Locale,
): string =>
  candidates
    .map((text) => plainText(text[locale]))
    .find((text) => !PROVIDER_NAMES.test(text)) ??
  SITE_TEXT.homeDescription[locale]

/** What both root layouts share: the base address and the title template. */
export const siteMetadata = (locale: Locale): Metadata => ({
  metadataBase: siteUrl(),
  title: { template: `%s · ${SITE_NAME}`, default: SITE_NAME },
  description: SITE_TEXT.homeDescription[locale],
})

/** Every page goes through here, so none ships without its alternates. */
export const pageMetadata = ({
  path,
  locale,
  title,
  description,
}: PageDetails): Metadata => ({
  title,
  description,
  alternates: {
    canonical: localePath(path, locale),
    languages: editions(path, localePath),
  },
  // What a chat or a social site shows for a shared link.
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: PROVIDER_NAMES.test(title) ? SITE_NAME : title,
    description,
    url: localePath(path, locale),
    locale: OPEN_GRAPH_LOCALES[locale],
  },
})

export const homeMetadata = (locale: Locale): Metadata => ({
  ...pageMetadata({
    path: '/',
    locale,
    title: SITE_TEXT.homeTitle[locale],
    description: SITE_TEXT.homeDescription[locale],
  }),
  // A layout's title template does not reach the page beside it.
  title: { absolute: `${SITE_TEXT.homeTitle[locale]} · ${SITE_NAME}` },
})

export const aboutMetadata = (locale: Locale): Metadata =>
  pageMetadata({
    path: '/about/',
    locale,
    title: SITE_TEXT.aboutTitle[locale],
    description: SITE_TEXT.aboutDescription[locale],
  })

export const courseMetadata = (course: Course, locale: Locale): Metadata =>
  pageMetadata({
    path: coursePath(course.id),
    locale,
    title: course.title[locale],
    description: metaDescription(
      [course.audience, course.summary, COURSE_TEXT.courseDescription],
      locale,
    ),
  })

export const moduleMetadata = (
  course: Course,
  unit: Module,
  locale: Locale,
): Metadata =>
  pageMetadata({
    path: modulePath(course.id, unit.id),
    locale,
    title: unit.title[locale],
    description: metaDescription(
      [unit.summary, COURSE_TEXT.moduleDescription],
      locale,
    ),
  })

export const lessonMetadata = (
  course: Course,
  unit: Module,
  lesson: Lesson,
  locale: Locale,
): Metadata =>
  pageMetadata({
    path: lessonPath(course.id, unit.id, lesson.id),
    locale,
    title: plainText(lesson.title[locale]),
    description: metaDescription(
      [lesson.summary, COURSE_TEXT.lessonDescription],
      locale,
    ),
  })

export const examMetadata = (
  course: Course,
  exam: Exam,
  locale: Locale,
): Metadata =>
  pageMetadata({
    path: examPath(course.id),
    locale,
    title: exam.title[locale],
    description: COURSE_TEXT.examDescription[locale],
  })

/** Every page of both editions, each with the address of the other. */
export const sitemapEntries = (
  catalog: Course[],
  site: URL = siteUrl(),
): MetadataRoute.Sitemap => {
  const reviewed = catalog.map((course) => course.reviewed).sort()
  const latest = reviewed.at(-1)
  const pages = [
    { path: '/', day: latest },
    { path: '/about/', day: latest },
    ...catalog.flatMap((course) => [
      { path: coursePath(course.id), day: course.reviewed },
      ...course.modules.flatMap((unit) => [
        { path: modulePath(course.id, unit.id), day: course.reviewed },
        ...unit.lessons.map((lesson) => ({
          path: lessonPath(course.id, unit.id, lesson.id),
          day: lesson.reviewed,
        })),
      ]),
      ...(course.exam
        ? [{ path: examPath(course.id), day: course.reviewed }]
        : []),
    ]),
  ]
  const address = (path: string, locale: Locale) => pageUrl(path, locale, site)
  return pages.flatMap(({ path, day }) =>
    (['es', 'en'] as const).map((locale) => ({
      url: address(path, locale),
      lastModified: day,
      alternates: { languages: editions(path, address) },
    })),
  )
}

export const navHref = (item: SiteNavItem, locale: Locale): string =>
  `${localePath(item.path, locale)}${item.hash ?? ''}`

/**
 * The `aria-current` of a header link: `page` on its own page and `true`
 * inside its section. Everything but the about page belongs to the courses.
 */
export const navCurrent = (
  item: SiteNavItem,
  pathname: string,
): 'page' | 'true' | undefined => {
  const path = localePath(splitLocale(pathname).path, 'es')
  if (path === item.path) return 'page'
  return item.id === 'courses' && path !== '/about/' ? 'true' : undefined
}

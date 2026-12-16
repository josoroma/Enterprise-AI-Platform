import { readdirSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { COURSES } from '@/lib/catalog/constants'
import { reservedIds } from '@/lib/catalog/utils'
import { courseIssues } from '@/lib/content/issues'
import { PROVIDER_NAMES } from '@/lib/site/constants'

const CONTENT = path.join(import.meta.dirname, '..', 'content')
/** AWS puts its Spanish pages under /es_es/ (documentation) or /es/. */
const SPANISH_PAGE = /\/es(?:_es)?\//

const folders = (...segments: string[]): string[] =>
  readdirSync(path.join(CONTENT, ...segments), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

const sortedIds = (items: { id: string }[]): string[] =>
  items.map((item) => item.id).sort()

describe('the catalog', () => {
  it('gives every course its own address', () => {
    const ids = COURSES.map((course) => course.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.filter((id) => reservedIds().includes(id))).toEqual([])
  })

  // A test asks for the settings of a lab by lesson id alone: labSample.
  it('gives every lesson an id no other lesson has, in any course', () => {
    const ids = COURSES.flatMap((course) =>
      course.modules.flatMap((unit) => unit.plan.map((lesson) => lesson.id)),
    )
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([])
  })

  it('lists every course that has a folder', () => {
    expect(sortedIds(COURSES)).toEqual(folders())
  })
})

describe.each(COURSES.map((course) => [course.id, course] as const))(
  '%s',
  (courseId, course) => {
    it('has no broken links, gaps or differences between editions', () => {
      expect(courseIssues(course)).toEqual([])
    })

    it('keeps each module and written lesson in a folder named by its id', () => {
      expect(sortedIds(course.modules)).toEqual(folders(courseId))
      for (const unit of course.modules)
        expect([unit.id, sortedIds(unit.lessons)]).toEqual([
          unit.id,
          folders(courseId, unit.id),
        ])
    })

    it('keeps provider and exam names out of its title and meta description', () => {
      const texts = [course.title, course.shortTitle, course.audience]
      for (const text of texts.flatMap((item) => [item.es, item.en]))
        expect(text).not.toMatch(PROVIDER_NAMES)
    })

    it('says the language of every title a screen reader could misread', () => {
      const sources = course.sources.filter(
        (source) => SPANISH_PAGE.test(source.url) && source.lang !== 'es',
      )
      const links = course.modules
        .flatMap((unit) => unit.keepLearning)
        .filter((link) => link.title.es === link.title.en && !link.lang)
      expect(sources.map((source) => source.id)).toEqual([])
      expect(links.map((link) => link.title.en)).toEqual([])
    })
  },
)

import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import { ModuleView } from '@/components/course/module-view'
import { LessonView } from '@/components/lesson/lesson-view'
import type {
  Blueprint,
  Course,
  Lesson,
  Module,
  Question,
} from '@/lib/content/schema'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { PART_TEXT } from '@/lib/lesson/constants'
import { fixtureCourse, serving } from '@/lib/testing/fixture-course'

vi.mock('@/components/labs/lab-host', () => ({
  LabHost: ({ lab, locale }: { lab: { id: string }; locale: Locale }) => (
    <div data-lab={lab.id} data-locale={locale} />
  ),
}))
vi.mock('@/components/figures/figure-host', () => ({
  FigureHost: ({ caption }: { caption: string }) => <figure>{caption}</figure>,
}))

const parts = (course: Course): { unit: Module; lesson: Lesson } => {
  const unit = course.modules[0]
  const lesson = unit?.lessons[0]
  if (!unit || !lesson) throw new Error('The fixture course has no lesson')
  return { unit, lesson }
}

const show = (course: Course, locale: Locale): string => {
  const { unit, lesson } = parts(course)
  return renderToStaticMarkup(
    <LessonView
      course={course}
      module={unit}
      lesson={lesson}
      locale={locale}
    />,
  )
}

/** The text a reader gets, without tags. */
const words = (html: string): string =>
  html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')

const questions = (lesson: Lesson): Question[] => [
  ...lesson.sections.flatMap((section) =>
    section.blocks.flatMap((block) =>
      block.kind === 'check' ? [block.question] : [],
    ),
  ),
  ...lesson.practice,
  ...lesson.quiz,
]

describe.each(LOCALES)('LessonView in %s', (locale) => {
  const course = fixtureCourse()
  const { lesson } = parts(course)
  const html = show(course, locale)
  const text = words(html)

  it('has one main heading, with the title of the lesson', () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(html).toMatch(new RegExp(`<h1[^>]*>${lesson.title[locale]}</h1>`))
  })

  it('shows the objectives, every section and every block', () => {
    for (const objective of lesson.objectives)
      expect(text).toContain(objective.text[locale])
    for (const section of lesson.sections) {
      expect(html).toContain(`id="section-${section.id}"`)
      expect(text).toContain(section.title[locale])
    }
    expect(text).toContain(locale === 'es' ? 'Transporta' : 'It carries')
    expect(html).toContain(
      `<div data-lab="embedding-map" data-locale="${locale}"></div>`,
    )
  })

  it('shows every question with its options, and no explanation yet', () => {
    for (const question of questions(lesson)) {
      expect(html).toContain(`id="question-${question.id}-prompt"`)
      expect(text).toContain(question.prompt[locale])
    }
    const options = words(html).match(
      locale === 'es' ? /Opción [a-d]/g : /Choice [a-d]/g,
    )
    expect(options).toHaveLength(questions(lesson).length * 4)
    expect(text).not.toContain(locale === 'es' ? 'Motivo a' : 'Reason a')
  })

  it('shows the takeaways and every part in the order that teaches', () => {
    for (const takeaway of lesson.takeaways)
      expect(text).toContain(takeaway[locale])
    const order = Object.keys(PART_TEXT).map((part) =>
      html.indexOf(`id="${part}"`),
    )
    expect(order).not.toContain(-1)
    expect(order).toEqual(order.toSorted((a, b) => a - b))
  })

  it('shows every term with its translation and definition', () => {
    const other = locale === 'es' ? 'en' : 'es'
    const label = locale === 'es' ? 'En inglés' : 'In Spanish'
    for (const term of lesson.terms) {
      expect(text).toContain(`${label}: ${term.term[other]}`)
      expect(html).toContain(`<span lang="${other}">${term.term[other]}</span>`)
      expect(text).toContain(term.definition[locale])
    }
  })

  it('links each citation to its source, read on a day', () => {
    expect(html).toContain('href="#source-botany"')
    expect(html).toContain('id="source-botany"')
    expect(html).toContain('href="https://example.com/botany"')
    expect(html).toContain('<span lang="en">Botany notes</span>')
    expect(text).toContain(
      locale === 'es'
        ? 'Test press. Leída el 15 de diciembre de 2026.'
        : 'Test press. Accessed December 15, 2026.',
    )
  })

  // next/link adds the final slash from next.config.ts, so it is absent here.
  it('keeps internal links inside the edition', () => {
    const prefix = locale === 'es' ? '' : '/en'
    const links = [...html.matchAll(/href="(\/[^"]*)"/g)].map(
      ([, href]) => href,
    )
    expect(links).toEqual([
      `${prefix}/garden-basics`,
      `${prefix}/garden-basics/soil`,
      `${prefix}/garden-basics#map`,
    ])
  })

  it('never links to a lesson that is not written', () => {
    expect(html).not.toContain('/soil/watering')
  })

  it('does not mention an exam when the course has none', () => {
    expect(text).not.toMatch(/ex[aá]m/i)
    expect(html).not.toContain('#tasks-title')
  })

  it('names the blueprint tasks its objectives serve, and links to them', () => {
    const guided = serving('any')
    const { unit } = parts(guided)
    const blueprint: Blueprint = {
      title: { es: 'Plan de la huerta', en: 'Garden plan' },
      version: '3',
      source: 'botany',
      areas: [
        {
          id: 'ground',
          title: { es: 'La tierra', en: 'The ground' },
          weight: 100,
          tasks: [
            { id: 'any', text: { es: 'Cavar bien.', en: 'Dig well.' } },
            { id: 'other', text: { es: 'Otra tarea.', en: 'Other task.' } },
          ],
        },
      ],
    }
    const withPlan = { ...guided, blueprint }
    const page = show(withPlan, locale)
    expect(words(page)).toContain(
      `${blueprint.title[locale]}any${locale === 'es' ? 'Cavar bien.' : 'Dig well.'}`,
    )
    expect(words(page)).not.toMatch(/Otra tarea|Other task/)

    const prefix = locale === 'es' ? '' : '/en'
    expect(page).toContain(`href="${prefix}/garden-basics/soil#tasks-title"`)
    const target = renderToStaticMarkup(
      <ModuleView course={withPlan} module={unit} locale={locale} />,
    )
    expect(target).toContain('id="tasks-title"')
  })

  it('gives every id once', () => {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('LessonView with everything a lesson can hold', () => {
  const course = fixtureCourse()
  const { unit, lesson } = parts(course)
  const [first, ...others] = lesson.sections
  const [plan] = unit.plan
  if (!first || !plan) throw new Error('The fixture lesson has no section')
  const next: Lesson = {
    ...lesson,
    id: 'watering',
    title: { es: 'El riego', en: 'Watering' },
  }
  const full: Course = {
    ...course,
    modules: [
      {
        ...unit,
        lessons: [
          {
            ...lesson,
            sections: [
              {
                ...first,
                blocks: [
                  {
                    kind: 'callout',
                    tone: 'careful',
                    title: { es: 'No riegue de más', en: 'Do not overwater' },
                    body: { es: 'Se **pudre**.', en: 'It **rots**.' },
                  },
                  {
                    kind: 'table',
                    caption: { es: 'Agua por día', en: 'Water per day' },
                    columns: [
                      { es: 'Planta', en: 'Plant' },
                      { es: 'Litros', en: 'Liters' },
                    ],
                    rows: [
                      [
                        { es: 'Tomate', en: 'Tomato' },
                        { es: 'Dos', en: 'Two' },
                      ],
                      [
                        { es: 'Cacto', en: 'Cactus' },
                        { es: 'Casi nada', en: 'Almost none' },
                      ],
                    ],
                  },
                  {
                    kind: 'code',
                    caption: {
                      es: 'El archivo `riego`',
                      en: 'The file `water`',
                    },
                    code: {
                      es: 'riego:\n  litros: 2 # por **día**',
                      en: 'water:\n  liters: 2 # a **day**',
                    },
                    highlight: [2],
                  },
                  {
                    kind: 'figure',
                    figure: 'token-journey',
                    caption: { es: 'El `viaje`', en: 'The `journey`' },
                  },
                ],
              },
              ...others,
            ],
          },
          next,
        ],
      },
    ],
  }
  const html = show(full, 'en')

  it('draws callouts, tables with row headers, and figures', () => {
    expect(words(html)).toContain('Careful')
    expect(html).toContain('>rots</strong>')
    expect(html).toMatch(/<caption[^>]*>Water per day<\/caption>/)
    expect(html).toMatch(/<th scope="row"[^>]*>Cactus<\/th>/)
    expect(html).toContain('<figure>The journey</figure>')
  })

  it('shows code as typed, and says which lines are highlighted', () => {
    const code = /<pre[^>]*>(?<code>.*?)<\/pre>/s.exec(html)?.groups?.code
    const shown = code?.replaceAll(/<[^>]*>/g, '')
    expect(shown).toBe('water:\nHighlighted line:   liters: 2 # a **day**\n')
    expect(words(html)).toContain('The file water')
  })

  it('goes on to the next written lesson', () => {
    expect(html).toContain('href="/en/garden-basics/soil/watering"')
    expect(words(html)).toContain('Next lessonWatering')
  })

  it('leaves out the sources when nothing is cited', () => {
    expect(html).not.toContain('id="sources"')
    expect(html).not.toContain('href="#sources"')
  })
})

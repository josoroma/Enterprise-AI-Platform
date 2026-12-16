import { describe, expect, it } from 'vitest'

import { courseIssues } from '@/lib/content/issues'
import { BlockSchema, CourseSchema } from '@/lib/content/schema'
import type {
  Blueprint,
  Course,
  Exam,
  Lesson,
  Module,
} from '@/lib/content/schema'
import {
  examCourse,
  examQuestion,
  fixtureCourse,
  serving,
  withLesson,
} from '@/lib/testing/fixture-course'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const withText = (es: string, en: string): Course =>
  withLesson((lesson) => (lesson.summary = { es, en }))

const guide = (): Blueprint => ({
  title: { es: 'Guía', en: 'Guide' },
  version: '1',
  source: 'botany',
  areas: [
    {
      id: 'plants',
      title: { es: 'Plantas', en: 'Plants' },
      weight: 100,
      tasks: [{ id: 'any', text: { es: 'Una', en: 'One' } }],
    },
  ],
})

/** The fixture as an exam course, with one change in its parts. */
const withGuide = (
  change: (
    course: Course,
    unit: Module,
    blueprint: Blueprint,
  ) => void = () => {},
): Course => {
  const blueprint = guide()
  const course: Course = { ...serving('any'), blueprint }
  const unit = course.modules[0]
  if (!unit) throw new Error('The fixture has no module')
  change(course, unit, blueprint)
  return course
}

const firstOf = <Item>(items: Item[]): Item => {
  const item = items[0]
  if (item === undefined) throw new Error('The list is empty')
  return item
}

/** Adds a lab to the first section, with another text in its first question. */
const showRag = (lesson: Lesson, es: string, en = es) => {
  const lab = structuredClone(labSample('rag-path', 'rag-and-vector-stores'))
  firstOf(lab.questions).text = { es, en }
  firstOf(lesson.sections).blocks.push({ kind: 'lab', lab })
}

describe('courseIssues', () => {
  it('finds nothing wrong with the fixture, with a blueprint or without', () => {
    expect(courseIssues(fixtureCourse())).toEqual([])
    expect(courseIssues(withGuide())).toEqual([])
  })

  it.each([
    [
      'a term inside bold',
      'La **[[root|raíz]]** bebe.',
      'The **root** drinks.',
    ],
    ['a term id in the wrong case', '[[Root|raíz]]', '[[Root|root]]'],
    ['a term that does not close', '[[root|raíz] ]', '[[root|root] ]'],
    ['a source id in the wrong case', 'Bebe.[^Botany]', 'It drinks.[^Botany]'],
    ['a source id with a space', 'Bebe.[^botany ]', 'It drinks.[^botany ]'],
    ['a citation inside bold', '**Bebe.[^botany]**', '**It drinks.[^botany]**'],
    ['bold that does not close', 'La **raíz bebe.', 'The **root drinks.'],
    ['code that does not close', 'La `raíz bebe.', 'The `root drinks.'],
    ['italics', 'La raíz (_root_) bebe.', 'The root (_raíz_) drinks.'],
    ['a mistake in one edition only', 'La raíz bebe.', 'The _root_ drinks.'],
  ])('reports markup that would show as typed: %s', (_, es, en) => {
    expect(courseIssues(withText(es, en)).join('\n')).toMatch(
      /Markup the page cannot read/,
    )
  })

  it.each(
    LAB_USES.map(({ lesson, section = '', spec }) => [
      [spec.id, lesson, section].filter(Boolean).join(' in '),
      spec,
    ]),
  )('finds nothing wrong with the texts of %s', (_, lab) => {
    const course = withLesson((lesson) =>
      firstOf(lesson.sections).blocks.push({ kind: 'lab', lab }),
    )
    expect(courseIssues(course)).toEqual([])
  })

  it('takes brackets and underscores in code or inside a word', () => {
    expect(
      courseIssues(
        withText('Use `[[1, 2]]`, `_x` y a_b.', 'Use `[[1]]` or a_b.'),
      ),
    ).toEqual([])
  })

  it.each<[string, (lesson: Lesson) => void, RegExp]>([
    [
      'a citation left out of one edition',
      (lesson) => (lesson.summary = { es: 'Sí.[^botany]', en: 'Yes.' }),
      /differ between editions/,
    ],
    [
      'an unknown source',
      (lesson) => (lesson.summary = { es: 'Sí.[^x]', en: 'Yes.[^x]' }),
      /Unknown source "x"/,
    ],
    [
      'an unknown term',
      (lesson) => (lesson.summary = { es: '[[x|y]]', en: '[[x|z]]' }),
      /Unknown term "x"/,
    ],
    [
      'text copied instead of translated',
      (lesson) => {
        const text = 'The same long sentence in both'
        lesson.summary = { es: text, en: text }
      },
      /identical/,
    ],
    [
      'an objective the quiz forgets',
      (lesson) => lesson.quiz.pop(),
      /does not cover objective explain-roots/,
    ],
    ['a lesson with no lab', (lesson) => lesson.sections.pop(), /no lab/],
    [
      'a lab whose challenge starts solved',
      (lesson) =>
        firstOf(lesson.sections).blocks.push({
          kind: 'lab',
          lab: { ...labSample('threshold-metrics', 'model-metrics'), start: 3 },
        }),
      /Lab threshold-metrics in section root breaks a rule: One threshold costs least/,
    ],
    [
      'a text of a lab copied instead of translated',
      (lesson) => showRag(lesson, 'Where do I charge my bike?'),
      /Lab rag-path in section root: Spanish and English are identical in "Where/,
    ],
    [
      'markup in a text of a lab',
      (lesson) =>
        showRag(lesson, '¿A qué **hora** abre?', 'When does it open?'),
      /Lab rag-path in section root: Markup in "¿A qué \*\*hora/,
    ],
    [
      'markup that does not close in a text of a lab',
      (lesson) => showRag(lesson, '¿A qué hora abre?', 'When does it **open?'),
      /Lab rag-path in section root: Markup in "When does it \*\*open/,
    ],
    [
      'markup across the pieces a model writes one by one',
      (lesson) => {
        const lab = structuredClone(
          labSample('next-token', 'inference-parameters', 'length'),
        )
        firstOf(lab.texts).rest = {
          es: [' a', ' las', ' **nueve', '**.'],
          en: [' at', ' nine', '.'],
        }
        firstOf(lesson.sections).blocks.push({ kind: 'lab', lab })
      },
      /Lab next-token in section root: Markup in " a las \*\*nueve\*\*/,
    ],
    [
      'a citation in a text of a lab',
      (lesson) => showRag(lesson, '¿Abre?[^botany]', 'Does it open?[^botany]'),
      /Lab rag-path in section root: Markup in "¿Abre\?\[\^botany/,
    ],
    [
      'a table row with a missing cell',
      (lesson) => {
        const cell = { es: 'Sí', en: 'Yes' }
        firstOf(lesson.sections).blocks.push({
          kind: 'table',
          caption: cell,
          columns: [cell, cell],
          rows: [[cell, cell], [cell]],
        })
      },
      /table row in section root has too few or too many cells/,
    ],
    [
      'a citation on a flashcard',
      (lesson) =>
        (firstOf(lesson.flashcards).back = {
          es: 'Agua.[^botany]',
          en: 'Water.[^botany]',
        }),
      /citation that is never shown in "Agua/,
    ],
    [
      'a citation in a heading',
      (lesson) =>
        (firstOf(lesson.sections).title = {
          es: 'Raíz[^botany]',
          en: 'Root[^botany]',
        }),
      /citation that is never shown in "Raíz/,
    ],
    [
      'an objective taught in a section that does not exist',
      (lesson) => firstOf(lesson.objectives).sections.push('leaf'),
      /Objective name-parts names an unknown section leaf/,
    ],
    [
      'a question on an unknown objective',
      (lesson) => (firstOf(lesson.practice).objective = 'fly'),
      /Question p1 names an unknown objective/,
    ],
    [
      'a repeated option',
      (lesson) => {
        const { options } = firstOf(lesson.quiz)
        options.push(firstOf(options))
      },
      /Question q1 repeats option a/,
    ],
    [
      'a repeated section id',
      (lesson) => lesson.sections.push(firstOf(lesson.sections)),
      /Repeated section id root/,
    ],
    [
      'a question id used in two parts',
      (lesson) => (firstOf(lesson.quiz).id = 'p1'),
      /Repeated question id p1/,
    ],
    [
      'a repeated term id',
      (lesson) => lesson.terms.push(firstOf(lesson.terms)),
      /Repeated term id root/,
    ],
    [
      'a repeated flashcard id',
      (lesson) => lesson.flashcards.push(firstOf(lesson.flashcards)),
      /Repeated flashcard id c1/,
    ],
    [
      'a repeated objective id',
      (lesson) => lesson.objectives.push(firstOf(lesson.objectives)),
      /Repeated objective id name-parts/,
    ],
    [
      'markup in the name of a term',
      (lesson) => (firstOf(lesson.terms).term.es = '**raíz**'),
      /Term root has markup in its name/,
    ],
    [
      'a practice question with no hint',
      (lesson) => delete lesson.practice[0]?.hint,
      /needs a hint/,
    ],
  ])('reports %s', (_, change, expected) => {
    expect(courseIssues(withLesson(change)).join('\n')).toMatch(expected)
  })

  it.each<[string, Parameters<typeof withGuide>[0], string]>([
    [
      'a blueprint task no lesson covers',
      (_, __, blueprint) =>
        firstOf(blueprint.areas).tasks.push({
          id: 'other',
          text: { es: 'Otra', en: 'Another' },
        }),
      'No lesson covers task other',
    ],
    [
      'a repeated module id',
      (course, unit) =>
        course.modules.push({
          ...unit,
          plan: [{ ...firstOf(unit.plan), id: 'pruning' }],
          lessons: [],
        }),
      'Repeated module id soil',
    ],
    [
      'a repeated lesson id',
      (_, unit) => unit.plan.push(firstOf(unit.plan)),
      'Repeated lesson id parts-of-a-plant',
    ],
    [
      'a repeated source id',
      (course) => course.sources.push(firstOf(course.sources)),
      'Repeated source id botany',
    ],
    [
      'a fact with an unknown source',
      (course) => {
        const text = { es: 'Dato', en: 'Fact' }
        course.facts.push({ label: text, value: text, source: 'x' })
      },
      'Unknown source x in the course facts',
    ],
    [
      'a blueprint with an unknown source',
      (_, __, blueprint) => (blueprint.source = 'x'),
      'Unknown blueprint source x',
    ],
    [
      'an area with an unknown source',
      (_, __, blueprint) => (firstOf(blueprint.areas).source = 'x'),
      'Unknown blueprint source x',
    ],
    [
      'a version with an unknown source',
      (_, __, blueprint) => (blueprint.versionSource = 'x'),
      'Unknown blueprint source x',
    ],
    [
      'a source nothing cites',
      (course) =>
        course.sources.push({ ...firstOf(course.sources), id: 'spare' }),
      'Nothing cites source spare',
    ],
    [
      'weights that do not add up to 100',
      (_, __, blueprint) => (firstOf(blueprint.areas).weight = 90),
      'Blueprint weights add up to 90',
    ],
    [
      'a module in an unknown area',
      (_, unit) => (unit.area = 'animals'),
      'Module soil names an unknown area',
    ],
    [
      'a planned lesson with an unknown task',
      (_, unit) => unit.plan.at(-1)?.tasks.push('x'),
      'Lesson watering names an unknown task x',
    ],
    [
      'a lesson missing from its plan',
      (_, unit) => unit.plan.shift(),
      "Lesson parts-of-a-plant is missing from its module's plan",
    ],
    [
      'an objective on a task outside the plan',
      (_, unit) => firstOf(firstOf(unit.lessons).objectives).tasks.push('x'),
      'Lesson parts-of-a-plant covers task x outside its plan',
    ],
  ])('reports %s, and nothing else', (_, change, expected) => {
    expect(courseIssues(withGuide(change))).toEqual([
      `garden-basics: ${expected}`,
    ])
  })
})

describe('a code block', () => {
  const codeOf = (es: string, en: string, highlight?: number[]) =>
    BlockSchema.safeParse({
      kind: 'code',
      caption: { es: 'Un archivo', en: 'A file' },
      code: { es, en },
      highlight,
    }).error?.message ?? ''

  it('has the same lines in both editions, and fits its column', () => {
    expect(codeOf('a: 1 # uno\nb: 2', 'a: 1 # one\nb: 2', [2])).toBe('')
    expect(codeOf('a\nb', 'a')).toContain('the same lines')
    expect(codeOf('a', 'a', [2])).toContain('highlighted line exists')
    expect(codeOf('a '.repeat(40), 'a')).toContain('at most 72 characters')
    expect(codeOf('a ', 'a')).toContain('no spaces at the end')
    expect(codeOf('a\n'.repeat(41), 'a\n'.repeat(41))).toContain('40 lines')
  })
})

describe('a course with no exam', () => {
  it('needs no facts and no tasks', () => {
    const course = fixtureCourse()
    expect(CourseSchema.safeParse(course).error).toBeUndefined()
    expect(course.facts).toEqual([])
    expect(courseIssues(course)).toEqual([])
  })

  it('needs tasks everywhere once it has a blueprint', () => {
    expect(courseIssues({ ...fixtureCourse(), blueprint: guide() })).toEqual([
      'garden-basics: No lesson covers task any',
      'garden-basics: Lesson parts-of-a-plant names no task',
      'garden-basics: Lesson watering names no task',
      'garden-basics: Objective name-parts of lesson parts-of-a-plant names no task',
      'garden-basics: Objective explain-roots of lesson parts-of-a-plant names no task',
    ])
  })
})

describe('an exam', () => {
  const withExam = (change: (exam: Exam, course: Course) => void) => {
    const course = examCourse()
    change(course.exam, course)
    return courseIssues(course)
  }
  const cited = { es: 'Sí.[^botany]', en: 'Yes.[^botany]' }
  const spare = {
    id: 'spare',
    title: 'Spare notes',
    publisher: 'Test press',
    url: 'https://example.com/spare',
    accessed: '2026-12-15',
  }

  it('passes when its questions follow the weights', () => {
    const course = examCourse()
    expect(CourseSchema.safeParse(course).error).toBeUndefined()
    expect(courseIssues(course)).toEqual([])
  })

  it('can be a bank that holds whole exams', () => {
    const bank = (copies: number) =>
      withExam((exam) => {
        exam.length = exam.questions.length
        exam.questions = Array.from({ length: copies }, (_, copy) =>
          exam.questions.map((question) => ({
            ...question,
            id: `${question.id}-${copy}`,
          })),
        ).flat()
      })
    expect(bank(3)).toEqual([])
    expect(
      withExam((exam) => {
        exam.length = 4
      }).join(),
    ).toContain('5 questions do not make whole exams of 4')
  })

  it('puts every question in one of its situations', () => {
    const scenario = (id: string) => ({
      id,
      title: { es: 'El vivero', en: 'The nursery' },
      text: { es: 'Usted riega.', en: 'You water.' },
    })
    const withScenarios = (at: (index: number) => string | undefined) =>
      withExam((exam) => {
        exam.scenarios = [scenario('nursery'), scenario('market')]
        exam.questions.forEach((question, index) => {
          question.scenario = at(index)
        })
      })
    expect(
      withScenarios((index) => (index < 2 ? 'nursery' : 'market')),
    ).toEqual([])
    const issues = withScenarios((index) =>
      index === 0 ? undefined : index === 1 ? 'port' : 'market',
    ).join()
    expect(issues).toContain('No question is about scenario nursery')
    expect(issues).toContain('Question e1 needs a scenario of the exam')
    expect(issues).toContain('Question e2 needs a scenario of the exam')
  })

  it('may cite sources in its explanations, which then count as used', () => {
    expect(
      withExam((exam, course) => {
        course.sources.push(spare)
        firstOf(firstOf(exam.questions).options).why = {
          es: 'Sí.[^spare]',
          en: 'Yes.[^spare]',
        }
      }),
    ).toEqual([])
  })

  it.each<[string, Parameters<typeof withExam>[0], string[]]>([
    [
      'a task that does not exist',
      (exam) => (firstOf(exam.questions).task = 'x'),
      [
        'Question e1 names an unknown task x',
        'Area ground has 2 questions and needs 3 of 5 for its 60%',
      ],
    ],
    [
      'a lesson in no plan',
      (exam) => (firstOf(exam.questions).lesson = 'x'),
      ['Question e1 names an unknown lesson x'],
    ],
    [
      'a repeated question id',
      (exam) => exam.questions.splice(1, 1, firstOf(exam.questions)),
      ['Repeated question id e1'],
    ],
    [
      'the id of a lesson question, checks in the text included',
      (exam) => {
        exam.questions.splice(0, 2, examQuestion('q1'), {
          ...examQuestion('check-root'),
        })
      },
      [
        'Question id q1 is taken by a lesson',
        'Question id check-root is taken by a lesson',
      ],
    ],
    [
      'a repeated option',
      (exam) => {
        const { options } = firstOf(exam.questions)
        options.splice(1, 1, firstOf(options))
      },
      ['Question e1 repeats option a'],
    ],
    [
      'a number of questions that does not follow the weights',
      (exam) => (firstOf(exam.questions).task = 'pick'),
      [
        'Area ground has 2 questions and needs 3 of 5 for its 60%',
        'Area harvest has 3 questions and needs 2 of 5 for its 40%',
      ],
    ],
    [
      'a link to a term, which an exam does not define',
      (exam) =>
        (firstOf(exam.questions).prompt = {
          es: '¿La [[root|raíz]]?',
          en: 'The [[root|root]]?',
        }),
      ['Unknown term "root" in "¿La [[root|raíz]]?"'],
    ],
    [
      'a citation in a prompt, before there is a list of sources',
      (exam) => (firstOf(exam.questions).prompt = cited),
      ['A citation that is never shown in "Sí.[^botany]"'],
    ],
    [
      'a citation in an option',
      (exam) => (firstOf(firstOf(exam.questions).options).text = cited),
      ['A citation that is never shown in "Sí.[^botany]"'],
    ],
    [
      'an unknown source, and a citation left out of one edition',
      (exam) =>
        (firstOf(firstOf(exam.questions).options).why = {
          es: 'Sí.[^x]',
          en: 'Yes.',
        }),
      [
        'Citations or terms differ between editions in "Sí.[^x]"',
        'Unknown source "x" in "Sí.[^x]"',
      ],
    ],
    [
      'markup the page would show as typed',
      (exam) => (exam.title = { es: 'Examen **final', en: 'Final exam' }),
      ['Markup the page cannot read in "Examen **final"'],
    ],
  ])('reports %s, and nothing else', (_, change, expected) => {
    expect(withExam(change)).toEqual(
      expected.map((issue) => `garden-basics/practice-exam: ${issue}`),
    )
  })

  it('needs a blueprint', () => {
    expect(
      courseIssues({ ...fixtureCourse(), exam: examCourse().exam }),
    ).toEqual(['garden-basics/practice-exam: An exam needs a blueprint'])
  })

  it('keeps its address free in every course', () => {
    const course = fixtureCourse()
    firstOf(course.modules).id = 'practice-exam'
    expect(courseIssues(course)).toEqual([
      'garden-basics: Module id practice-exam is the address of the exam',
    ])
  })
})

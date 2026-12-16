import { EXAM_SEGMENT } from '@/lib/catalog/utils'
import type {
  Course,
  Exam,
  ExamQuestion,
  Lesson,
  Question,
} from '@/lib/content/schema'
import {
  citedIds,
  lessonTexts,
  parseRichText,
  plainText,
  questionsPerArea,
  questionTexts,
} from '@/lib/content/utils'
import { LOCALES } from '@/lib/i18n/constants'
import type { Localized } from '@/lib/i18n/types'
import { labIssues } from '@/lib/labs/issues'
import type { LabSpec } from '@/lib/labs/schema'

const scenarioTexts = ({ scenarios = [] }: Exam): Localized[] =>
  scenarios.flatMap(({ title, text }) => [title, text])

const examTexts = (exam: Exam): Localized[] => [
  exam.title,
  ...scenarioTexts(exam),
  ...exam.questions.flatMap(questionTexts),
]

const duplicates = (ids: string[]): string[] => [
  ...new Set(ids.filter((id, index) => ids.indexOf(id) !== index)),
]

/** Markup that must be the same in both editions, such as citations. */
const anchors = (text: string): string =>
  parseRichText(text)
    .flatMap((node) => {
      if (node.kind === 'cite') return [`^${node.sourceId}`]
      return node.kind === 'term' ? [`[${node.termId}`] : []
    })
    .sort()
    .join(' ')

/**
 * Markup the reader would see as typed: unclosed, misspelled, one kind inside
 * another, or the `_italics_` that lessons do not have.
 */
const hasRawMarkup = (text: string): boolean =>
  parseRichText(text).some(
    (node) =>
      'text' in node &&
      node.kind !== 'code' &&
      /\*\*|`|\[\[|\]\]|\[\^|(?:^|[\s(])_\S/.test(node.text),
  )

/** Copied instead of translated. Names and code are the same in both. */
const isCopied = ({ es, en }: Localized): boolean =>
  es === en && es.split(/\s+/).length > 4

/** A text of a lab, with its language when that is the same in both editions. */
type SettingText = Localized & { lang?: string }

const isSettingText = (value: object): value is SettingText =>
  'es' in value &&
  'en' in value &&
  typeof value.es === 'string' &&
  typeof value.en === 'string'

/** A text in pieces, such as tokens, which the reader sees as one. */
type TextInPieces = { es: string[]; en: string[] }

const arePieces = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((piece) => typeof piece === 'string')

const isInPieces = (value: object): value is TextInPieces =>
  'es' in value && 'en' in value && arePieces(value.es) && arePieces(value.en)

/** Every text in the settings of a lab, however deep it is. */
const settingTexts = (value: unknown): SettingText[] => {
  if (typeof value !== 'object' || value === null) return []
  if (isSettingText(value)) return [value]
  return isInPieces(value)
    ? [{ es: value.es.join(''), en: value.en.join('') }]
    : Object.values(value).flatMap(settingTexts)
}

/** A lab shows its texts as they are, so it has no citations and no markup. */
const settingIssues = (lab: LabSpec): string[] =>
  settingTexts(lab).flatMap((text) => [
    ...(isCopied(text) && text.lang === undefined
      ? [
          `Spanish and English are identical in "${text.es.slice(0, 50)}", with no \`lang\` to say it is on purpose`,
        ]
      : []),
    ...LOCALES.map((locale) => text[locale])
      .filter(
        (shown) =>
          hasRawMarkup(shown) ||
          parseRichText(shown).some((node) => node.kind !== 'text'),
      )
      .map((shown) => `Markup in "${shown.slice(0, 50)}", shown as typed`),
  ])

/** Texts the page shows without their citations. */
const textsWithoutCitations = (lesson: Lesson): Localized[] => [
  lesson.title,
  ...lesson.sections.flatMap((section) => [
    section.title,
    ...section.blocks.flatMap((block) =>
      block.kind === 'figure' || block.kind === 'code' ? [block.caption] : [],
    ),
  ]),
  ...lesson.flashcards.flatMap((card) => [card.front, card.back]),
]

/** What is wrong with the markup and the translation of these texts. */
const textIssues = (
  texts: Localized[],
  sourceIds: ReadonlySet<string>,
  termIds: ReadonlySet<string>,
): string[] => {
  const issues: string[] = []
  for (const text of texts) {
    const excerpt = `"${text.es.slice(0, 50)}"`
    if (anchors(text.es) !== anchors(text.en))
      issues.push(`Citations or terms differ between editions in ${excerpt}`)
    if (isCopied(text))
      issues.push(`Spanish and English are identical in ${excerpt}`)
    for (const locale of LOCALES)
      if (hasRawMarkup(text[locale]))
        issues.push(
          `Markup the page cannot read in "${text[locale].slice(0, 50)}"`,
        )
    for (const node of parseRichText(text.es)) {
      if (node.kind === 'cite' && !sourceIds.has(node.sourceId))
        issues.push(`Unknown source "${node.sourceId}" in ${excerpt}`)
      if (node.kind === 'term' && !termIds.has(node.termId))
        issues.push(`Unknown term "${node.termId}" in ${excerpt}`)
    }
  }
  return issues
}

const hiddenCitations = (texts: Localized[]): string[] =>
  texts
    .filter((text) => citedIds([text.es]).size > 0)
    .map(
      (text) => `A citation that is never shown in "${text.es.slice(0, 50)}"`,
    )

const repeatedOptions = (question: Question | ExamQuestion): string[] =>
  duplicates(question.options.map((option) => option.id)).map(
    (id) => `Question ${question.id} repeats option ${id}`,
  )

/** Every question of a lesson, the checks inside its sections included. */
const lessonQuestions = (lesson: Lesson): Question[] => [
  ...lesson.sections.flatMap((section) =>
    section.blocks.flatMap((block) =>
      block.kind === 'check' ? [block.question] : [],
    ),
  ),
  ...lesson.practice,
  ...lesson.quiz,
]

const lessonIssues = (lesson: Lesson, course: Course): string[] => {
  const sourceIds = new Set(course.sources.map((source) => source.id))
  const termIds = new Set(lesson.terms.map((term) => term.id))
  const objectiveIds = new Set(lesson.objectives.map((item) => item.id))
  const sectionIds = new Set(lesson.sections.map((item) => item.id))
  const questions = lessonQuestions(lesson)
  const issues = textIssues(lessonTexts(lesson), sourceIds, termIds)

  for (const { id, term } of lesson.terms)
    if (LOCALES.some((locale) => plainText(term[locale]) !== term[locale]))
      issues.push(`Term ${id} has markup in its name, which shows as typed`)
  issues.push(...hiddenCitations(textsWithoutCitations(lesson)))
  for (const section of lesson.sections)
    for (const block of section.blocks)
      if (
        block.kind === 'table' &&
        block.rows.some((row) => row.length !== block.columns.length)
      )
        issues.push(
          `A table row in section ${section.id} has too few or too many cells`,
        )

  for (const question of questions) {
    if (!objectiveIds.has(question.objective))
      issues.push(`Question ${question.id} names an unknown objective`)
    issues.push(...repeatedOptions(question))
  }
  for (const question of lesson.practice)
    if (!question.hint)
      issues.push(`Practice question ${question.id} needs a hint`)
  for (const objective of lesson.objectives)
    for (const id of objective.sections)
      if (!sectionIds.has(id))
        issues.push(`Objective ${objective.id} names an unknown section ${id}`)
  for (const objective of objectiveIds)
    if (!lesson.quiz.some((question) => question.objective === objective))
      issues.push(`The quiz does not cover objective ${objective}`)
  const labs = lesson.sections.flatMap((section) =>
    section.blocks.flatMap((block) =>
      block.kind === 'lab' ? [{ section: section.id, lab: block.lab }] : [],
    ),
  )
  if (labs.length === 0) issues.push('The lesson has no lab')
  for (const { section, lab } of labs) {
    const name = `Lab ${lab.id} in section ${section}`
    issues.push(
      ...labIssues(lab).map((rule) => `${name} breaks a rule: ${rule}`),
      ...settingIssues(lab).map((issue) => `${name}: ${issue}`),
    )
  }

  for (const [name, ids] of Object.entries({
    section: lesson.sections.map((item) => item.id),
    question: questions.map((item) => item.id),
    term: lesson.terms.map((item) => item.id),
    flashcard: lesson.flashcards.map((item) => item.id),
    objective: lesson.objectives.map((item) => item.id),
  }))
    for (const id of duplicates(ids)) issues.push(`Repeated ${name} id ${id}`)

  return issues.map((issue) => `${course.id}/${lesson.id}: ${issue}`)
}

/** With situations, every question is in one and every one has questions. */
const scenarioIssues = ({ scenarios = [], questions }: Exam): string[] => {
  const known = scenarios.map(({ id }) => id)
  const used = new Set(questions.map(({ scenario }) => scenario))
  return [
    ...duplicates(known).map((id) => `Repeated scenario id ${id}`),
    ...known
      .filter((id) => !used.has(id))
      .map((id) => `No question is about scenario ${id}`),
    ...questions
      .filter(({ scenario }) =>
        scenario ? !known.includes(scenario) : known.length > 0,
      )
      .map(({ id }) => `Question ${id} needs a scenario of the exam`),
  ]
}

/**
 * The exam's own checks. Only explanations cite: the reader sees a prompt and
 * its options before there is a list of sources on the page.
 */
const examIssues = (exam: Exam, course: Course): string[] => {
  const areas = course.blueprint?.areas ?? []
  const areaOf = new Map(
    areas.flatMap((area) => area.tasks.map((task) => [task.id, area.id])),
  )
  const planned = new Set(
    course.modules.flatMap((unit) => unit.plan.map((plan) => plan.id)),
  )
  const taken = course.modules.flatMap((unit) =>
    unit.lessons.flatMap((lesson) => lessonQuestions(lesson)),
  )
  const inLessons = new Set(taken.map((question) => question.id))
  const ids = exam.questions.map((question) => question.id)
  const issues = [
    ...textIssues(
      examTexts(exam),
      new Set(course.sources.map((source) => source.id)),
      new Set(),
    ),
    ...hiddenCitations([
      exam.title,
      ...scenarioTexts(exam),
      ...exam.questions.flatMap((question) => [
        question.prompt,
        ...question.options.map((option) => option.text),
      ]),
    ]),
    ...duplicates(ids).map((id) => `Repeated question id ${id}`),
    ...ids
      .filter((id) => inLessons.has(id))
      .map((id) => `Question id ${id} is taken by a lesson`),
    ...exam.questions.flatMap(repeatedOptions),
    ...exam.questions
      .filter((question) => !planned.has(question.lesson))
      .map(
        ({ id, lesson }) => `Question ${id} names an unknown lesson ${lesson}`,
      ),
    ...scenarioIssues(exam),
  ]
  if (areas.length === 0) return [...issues, 'An exam needs a blueprint']

  issues.push(
    ...exam.questions
      .filter((question) => !areaOf.has(question.task))
      .map(({ id, task }) => `Question ${id} names an unknown task ${task}`),
  )
  // A bank of questions is made of whole exams, each one with its own weights.
  const length = exam.length ?? ids.length
  const exams = ids.length / length
  if (!Number.isInteger(exams))
    issues.push(`${ids.length} questions do not make whole exams of ${length}`)
  const expected = questionsPerArea(length, areas)
  for (const { id, weight } of areas) {
    const found = exam.questions.filter(
      (question) => areaOf.get(question.task) === id,
    ).length
    const needed = (expected[id] ?? 0) * exams
    if (found !== needed)
      issues.push(
        `Area ${id} has ${found} questions and needs ${needed} of ${ids.length} for its ${weight}%`,
      )
  }
  return issues
}

/**
 * What the schemas cannot see: links between lessons, the course blueprint and
 * its sources, and differences between the two editions. Empty when all is well.
 */
export const courseIssues = (course: Course): string[] => {
  const areas = course.blueprint?.areas ?? []
  const areaIds = new Set(areas.map((area) => area.id))
  const tasks = areas.flatMap((area) => area.tasks.map((task) => task.id))
  const plans = course.modules.flatMap((module) => module.plan)
  const planned = new Set(plans.flatMap((plan) => plan.tasks))
  const sourceIds = new Set(course.sources.map((source) => source.id))
  const issues = [
    ...duplicates(course.modules.map((module) => module.id)).map(
      (id) => `Repeated module id ${id}`,
    ),
    ...course.modules
      .filter((module) => module.id === EXAM_SEGMENT)
      .map((module) => `Module id ${module.id} is the address of the exam`),
    ...duplicates(plans.map((plan) => plan.id)).map(
      (id) => `Repeated lesson id ${id}`,
    ),
    ...duplicates(course.sources.map((source) => source.id)).map(
      (id) => `Repeated source id ${id}`,
    ),
    ...tasks
      .filter((task) => !planned.has(task))
      .map((task) => `No lesson covers task ${task}`),
    ...course.facts
      .filter((fact) => !sourceIds.has(fact.source))
      .map((fact) => `Unknown source ${fact.source} in the course facts`),
  ]

  const guideSources = course.blueprint
    ? [
        course.blueprint.source,
        course.blueprint.versionSource,
        ...areas.map((area) => area.source),
      ].filter((id) => id !== undefined)
    : []
  for (const id of guideSources)
    if (!sourceIds.has(id)) issues.push(`Unknown blueprint source ${id}`)
  const used = new Set([
    ...guideSources,
    ...course.facts.map((fact) => fact.source),
    ...citedIds(
      [
        ...course.modules.flatMap((module) =>
          module.lessons.flatMap(lessonTexts),
        ),
        ...(course.exam ? examTexts(course.exam) : []),
      ].map((text) => text.es),
    ),
  ])
  for (const id of sourceIds)
    if (!used.has(id)) issues.push(`Nothing cites source ${id}`)
  if (areas.length > 0) {
    const total = areas.reduce((sum, area) => sum + area.weight, 0)
    if (total !== 100) issues.push(`Blueprint weights add up to ${total}`)
  }

  for (const unit of course.modules) {
    if (unit.area && !areaIds.has(unit.area))
      issues.push(`Module ${unit.id} names an unknown area`)
    for (const plan of course.blueprint ? unit.plan : []) {
      if (plan.tasks.length === 0)
        issues.push(`Lesson ${plan.id} names no task`)
      for (const task of plan.tasks)
        if (!tasks.includes(task))
          issues.push(`Lesson ${plan.id} names an unknown task ${task}`)
    }
    for (const lesson of unit.lessons) {
      const plan = unit.plan.find((item) => item.id === lesson.id)
      if (!plan) {
        issues.push(`Lesson ${lesson.id} is missing from its module's plan`)
        continue
      }
      for (const objective of lesson.objectives) {
        if (course.blueprint && objective.tasks.length === 0)
          issues.push(
            `Objective ${objective.id} of lesson ${lesson.id} names no task`,
          )
        for (const task of objective.tasks)
          if (!plan.tasks.includes(task))
            issues.push(
              `Lesson ${lesson.id} covers task ${task} outside its plan`,
            )
      }
    }
  }

  return [
    ...issues.map((issue) => `${course.id}: ${issue}`),
    ...course.modules.flatMap((module) =>
      module.lessons.flatMap((lesson) => lessonIssues(lesson, course)),
    ),
    ...(course.exam ? examIssues(course.exam, course) : []).map(
      (issue) => `${course.id}/${EXAM_SEGMENT}: ${issue}`,
    ),
  ]
}

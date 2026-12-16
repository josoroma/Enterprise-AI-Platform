// Checks one lesson on its own, before its module lists it and while other
// lessons may be half written.
// Usage: node check-lesson.mjs <course-id>/<module-id>/<lesson-id>
import { existsSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(import.meta.dirname, '../../../..')

// Node runs TypeScript but does not know the project's `@/` addresses.
registerHooks({
  resolve: (specifier, context, next) => {
    if (!specifier.startsWith('@/')) return next(specifier, context)
    const file = `${join(root, specifier.slice(2))}.ts`
    return next(pathToFileURL(file).href, context)
  },
})

const target = process.argv[2] ?? ''
const [courseId, moduleId, lessonId] = target.split('/')
const folder = join(root, 'lib/content', target)
if (!lessonId || !existsSync(join(folder, 'constants.ts'))) {
  console.error('Usage: node check-lesson.mjs <course>/<module>/<lesson>')
  process.exit(2)
}

const load = (file) => import(pathToFileURL(join(root, file)).href)
const only = (exports, name) => {
  const [value, ...others] = Object.values(exports)
  if (!value || others.length > 0) throw new Error(`${name} exports one value`)
  return value
}

const { CourseSchema, LessonSchema } = await load('lib/content/schema.ts')
const { courseIssues } = await load('lib/content/issues.ts')
const { citedSources, plainText } = await load('lib/content/utils.ts')
const base = join('lib/content', courseId)
const lesson = only(
  await load(join('lib/content', target, 'constants.ts')),
  lessonId,
)
const parsed = LessonSchema.safeParse(lesson)
const problems = parsed.success
  ? []
  : parsed.error.issues.map(
      (issue) => `${issue.path.join('.')}: ${issue.message}`,
    )

if (parsed.success) {
  const sources = only(await load(join(base, 'sources.ts')), 'sources.ts')
  const blueprint = existsSync(join(root, base, 'blueprint.ts'))
    ? only(await load(join(base, 'blueprint.ts')), 'blueprint.ts')
    : undefined
  const unit = only(await load(join(base, moduleId, 'constants.ts')), moduleId)
  const text = { es: '-', en: '-' }
  const course = CourseSchema.parse({
    id: courseId,
    title: text,
    shortTitle: text,
    summary: text,
    audience: text,
    notice: text,
    reviewed: lesson.reviewed,
    facts: [],
    ...(blueprint ? { blueprint } : {}),
    modules: [{ ...unit, lessons: [lesson] }],
    sources,
  })
  const prefix = `${courseId}/${lessonId}: `
  problems.push(
    ...courseIssues(course).flatMap((issue) =>
      issue.startsWith(prefix) || issue.includes(` ${lessonId} `)
        ? [issue.replace(prefix, '')]
        : [],
    ),
  )
  if (lesson.id !== lessonId) problems.push(`The id is not "${lessonId}"`)

  // A reader who learns that the longest option is right stops reading.
  const questions = [
    ...lesson.sections.flatMap((section) =>
      section.blocks.flatMap((block) =>
        block.kind === 'check' ? [block.question] : [],
      ),
    ),
    ...lesson.practice,
    ...lesson.quiz,
  ]
  for (const locale of ['es', 'en']) {
    const single = questions.filter((question) => question.type === 'single')
    const size = (option) => plainText(option.text[locale]).length
    const longest = single.filter((question) => {
      const right = question.options.find((option) => option.correct)
      const others = question.options.filter((option) => !option.correct)
      return size(right) > Math.max(...others.map(size))
    })
    if (longest.length > single.length * 0.4)
      problems.push(
        `In ${locale}, the right option is the longest in ${longest.length} of ${single.length} questions: ${longest.map((question) => question.id).join(', ')}`,
      )
  }

  // An estimate that agrees with the reference lesson, which takes 35 minutes:
  // 180 words a minute, half of the explanations read, 3 minutes for a lab,
  // 30 seconds for a piece of code, 20 to think about a question and 12 for a card.
  const words = (items) =>
    items
      .map((item) => plainText(item.es).split(/\s+/).length)
      .reduce((sum, count) => sum + count, 0)
  const blocks = lesson.sections.flatMap((section) => section.blocks)
  const prose = [
    ...lesson.sections.map((section) => section.title),
    ...blocks.flatMap((block) => {
      if (block.kind === 'text') return [block.body]
      if (block.kind === 'list') return block.items
      if (block.kind === 'callout') return [block.title, block.body]
      if (block.kind === 'code') return [block.caption]
      return block.kind === 'table' ? block.rows.flat() : []
    }),
    ...lesson.takeaways,
    ...questions.flatMap((question) => [
      question.prompt,
      ...question.options.map((option) => option.text),
    ]),
  ]
  const whys = questions.flatMap((question) =>
    question.options.map((option) => option.why),
  )
  const minutes =
    (words(prose) + words(whys) / 2) / 180 +
    blocks.filter((block) => block.kind === 'lab').length * 3 +
    blocks.filter((block) => block.kind === 'code').length / 2 +
    questions.length / 3 +
    lesson.flashcards.length / 5
  console.log(
    `About ${Math.round(minutes)} minutes. The lesson says ${lesson.minutes}.`,
  )
  if (Math.abs(minutes - lesson.minutes) > 4)
    problems.push('Its minutes are more than 4 away from the estimate')
  console.log(
    `${lesson.sections.length} sections, ${questions.length} questions, ${citedSources(lesson, sources).length} sources`,
  )
}

for (const problem of problems) console.log(`✗ ${problem}`)
console.log(
  problems.length === 0 ? '✓ No problems' : `${problems.length} problems`,
)
process.exit(problems.length === 0 ? 0 : 1)

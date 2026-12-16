import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { COURSES } from '@/lib/catalog/constants'
import type { Lesson } from '@/lib/content/schema'
import { type LabSpec, LabSpecSchema } from '@/lib/labs/schema'
import type { LabId, LabSpecOf } from '@/lib/labs/types'

type LabUse = {
  lesson: string
  section?: string
  spec: LabSpec
}

export const SAMPLES = path.join(process.cwd(), 'lib/testing/lab-samples')

/**
 * Settings for a lab its lesson does not have yet: one file for each use, named
 * `<lab>--<lesson>.json`, with the section at the end when a lesson has two.
 * The folder is only there while somebody builds such a lab.
 */
export const readSamples = (): LabUse[] =>
  (existsSync(SAMPLES) ? readdirSync(SAMPLES) : []).sort().map((file) => {
    const [, lesson = '', section] = path.basename(file, '.json').split('--')
    const json = readFileSync(path.join(SAMPLES, file), 'utf8')
    const parsed = LabSpecSchema.safeParse(JSON.parse(json))
    if (!parsed.success) throw new Error(`${file}: ${parsed.error.message}`)
    return { lesson, section, spec: parsed.data }
  })

const labsOf = (lesson: Lesson): LabUse[] =>
  lesson.sections.flatMap((section) =>
    section.blocks.flatMap((block) =>
      block.kind === 'lab'
        ? [{ lesson: lesson.id, section: section.id, spec: block.lab }]
        : [],
    ),
  )

/** The uses in the lessons their modules list. */
const WRITTEN: readonly LabUse[] = COURSES.flatMap((course) =>
  course.modules.flatMap((unit) => unit.lessons.flatMap(labsOf)),
)

/** Whether a listed lesson already has the lab of this sample. */
export const isWritten = ({ lesson, section, spec }: LabUse): boolean =>
  WRITTEN.some(
    (use) =>
      use.lesson === lesson &&
      use.spec.id === spec.id &&
      (section === undefined || use.section === section),
  )

/**
 * Every use of every lab. A sample stands in for a lesson until the lesson has
 * the lab, so a lab can be tried and tested before any page shows it.
 */
export const LAB_USES: readonly LabUse[] = [
  ...readSamples().filter((sample) => !isWritten(sample)),
  ...WRITTEN,
]

const isOf = <Id extends LabId>(spec: LabSpec, id: Id): spec is LabSpecOf<Id> =>
  spec.id === id

/** The settings a lab has in one lesson. A lesson with two uses needs the section. */
export const labSample = <Id extends LabId>(
  labId: Id,
  lessonId: string,
  sectionId?: string,
): LabSpecOf<Id> => {
  const found = LAB_USES.flatMap(({ lesson, section, spec }) =>
    isOf(spec, labId) &&
    lesson === lessonId &&
    (sectionId === undefined || section === sectionId)
      ? [spec]
      : [],
  )
  const [spec, another] = found
  const name = [labId, lessonId, sectionId].filter(Boolean).join(' in ')
  if (!spec) throw new Error(`There is no sample of ${name}`)
  if (another) throw new Error(`Say the section: two samples of ${name}`)
  return spec
}

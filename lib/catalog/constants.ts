import { AI_PRACTITIONER } from '@/lib/content/ai-practitioner/constants'
import { CourseSchema } from '@/lib/content/schema'
import type { Course } from '@/lib/content/schema'

/** Every course on the site. Parsing here makes a build fail on bad content. */
export const COURSES: Course[] = [AI_PRACTITIONER].map((course) =>
  CourseSchema.parse(course),
)

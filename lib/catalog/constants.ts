import { AI_PRACTITIONER } from '@/lib/content/ai-practitioner/constants'
import { CLAUDE_ARCHITECT } from '@/lib/content/claude-architect/constants'
import { CourseSchema } from '@/lib/content/schema'
import type { Course } from '@/lib/content/schema'

/** Every course on the site, in the order the home page lists them. Parsing here makes a build fail on bad content. */
export const COURSES: Course[] = [CLAUDE_ARCHITECT, AI_PRACTITIONER].map(
  (course) => CourseSchema.parse(course),
)

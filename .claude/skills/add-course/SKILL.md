---
name: add-course
description: Add a course to the catalog - research its scope, write its blueprint, sources and lesson plan in both languages, and register it so its pages appear with no component changes.
when_to_use: When asked to add, outline or set up a new course, certification or syllabus.
argument-hint: '<course-id> "<title>"'
---

# Add a course

Target: $ARGUMENTS

Read `.claude/rules/lessons.md` and `.claude/rules/sources.md`, then `lib/content/ai-practitioner/constants.ts`, its `blueprint.ts`, its `sources.ts` and one module. `lib/testing/fixture-course.ts` is the smallest valid course, with no exam behind it.

1. **Scope.** Open the official syllabus or exam guide and read it fully. Note its version, areas, weights and tasks. A course with no exam leaves `blueprint` out, sets `facts: []` and gives its plans and objectives `tasks: []`.
2. **Check the name.** It starts with our words, not with someone else's product name. See `sources.md`.
3. **Outline.** One module per area, plus any hands-on module. Plan lessons of 20 to 40 minutes, each with one main idea, and give every blueprint task at least one lesson. Its id is one no lesson of any course has. Show the outline to the user before writing any lesson.
4. **Write** `lib/content/<course>/constants.ts`, `blueprint.ts` when there is an exam, `sources.ts`, and one folder with `constants.ts` per module. `lessons` starts empty. Write `notice` so a reader knows who the course is not connected to.
5. **Register** it in `lib/catalog/constants.ts`: its import and its entry in `COURSES`.
6. **Check.** Run `npm run check` and `npm run build`, then open the course page in both languages. Nothing under `components/` or `app/` should have changed. If it had to, fix the assumption for every course and extend the fixture test.

Then write the lessons with `/add-lesson`, one at a time until the first is approved. When they are written, a course with a blueprint can get an `exam`: see "Practice exam" in `lessons.md`.

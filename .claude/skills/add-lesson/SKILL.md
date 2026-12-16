---
name: add-lesson
description: Write a planned lesson as validated data in Spanish and English - research, objectives, sections, labs, practice, quiz and flashcards - then check it and open it in both languages.
when_to_use: When asked to write, add or rebuild a lesson.
argument-hint: '<course-id>/<module-id>/<lesson-id>'
---

# Add a lesson

Target: $ARGUMENTS

Read `.claude/rules/lessons.md`, `sources.md` and `writing.md`, the reference lesson named in `lessons.md`, `lib/content/schema.ts`, `lib/labs/schema.ts` and `docs/glossary.md`.

1. **Scope.** Find the lesson in its module's `plan`. Read its tasks in the course's `blueprint.ts`, and the same tasks in the official guide with every skill listed under them. Read the plans of the lessons before and after, so you neither repeat nor assume.
2. **Research.** Open the pages you will cite. Write down each fact with its address, what it applies to and today's date. Add them to `sources.ts`.
3. **Objectives and quiz first.** Write 2 to 5 objectives, then the quiz that would prove each one. If you cannot write a good question for an objective, it is too vague.
4. **Sections.** For each idea: a situation, something to handle or look at, the explanation, a `check`. Choose labs from `lib/labs/schema.ts`. If `lib/testing/lab-samples/` has a file for this lesson (`<lab>--<lesson>.json`), start from its settings and keep their ids, because the tests of the lab use them. If none fits, stop and say which lab the lesson needs (`/add-lab`). Once the sections are set, name in each objective's `sections` the ones that teach it.
5. **Practice, takeaways, terms, flashcards.** Practice questions differ from quiz questions in situation as well as wording.
6. **Write both editions together**, section by section. Spanish first or English first, but never one whole edition and then the other.
7. **Check it alone**: `node .claude/skills/add-lesson/scripts/check-lesson.mjs <course-id>/<module-id>/<lesson-id>`. It runs the schema and `courseIssues` on this lesson only, says when the right option is too often the longest, and estimates the minutes. Fix everything it lists.
8. **Register** the lesson in its module's `lessons`, and delete its files in `lib/testing/lab-samples/` if it has any. Until then it has no page, and `npm run check` fails in one test, "keeps each module and written lesson in a folder named by its id".
9. **Check.** Run `npx prettier --write` on your files and `npm run check`. Then run the dev server, open the lesson in both languages, and do it as a reader: every lab, every question, the quiz to the end. Time it and correct `minutes`.
10. **Review.** Run `/review-copy` on the file. Then have `fact-checker` check it, and fix what it finds.

Done means the checks pass, the fact-checker has nothing left, and you have finished the quiz in both languages.

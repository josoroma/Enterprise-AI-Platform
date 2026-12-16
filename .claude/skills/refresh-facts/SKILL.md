---
name: refresh-facts
description: Re-read the sources a course cites, find what changed (exam guide, prices, limits, model lists, links), and update the facts, dates and lessons that depend on them.
when_to_use: When asked to check, update or refresh facts, sources, links or exam details, before publishing, or when AWS announces a new exam guide version.
argument-hint: '[<course-id> | <course-id>/<module-id>/<lesson-id>]'
---

# Refresh facts

Target: $ARGUMENTS (everything in the catalog when empty)

Read `.claude/rules/sources.md`.

1. **Exam guide first.** Open the guide and its revisions page. If the version in `blueprint.ts` is old, update areas, weights and tasks, then run `npm test` to see which tasks no lesson covers.
2. **Check every source** the target cites. For several lessons, give each `fact-checker` agent one lesson. For each citation record: still true, changed, moved or gone.
3. **Check links in a browser** where a 200 proves nothing. AWS Skill Builder sends the same page for addresses that do not exist.
4. **Update.** Change the fact in both editions and everywhere it is used: text, questions, `why`, flashcards, labs. Search for the old value. Set `accessed` to today on each source you re-read, and `reviewed` on each lesson you finished. Set the course's own `reviewed` only when you have re-read the sources of all its `facts` and of its blueprint. Never move a date without reading the page.
5. **Remove** a fact whose source is gone and cannot be replaced.
6. Run `/review-copy` on changed text, then `npm run check`.

Report a table: source, what changed, where it was updated. List what you could not confirm.

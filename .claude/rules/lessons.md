---
paths:
  - 'lib/content/**/*.ts'
  - 'lib/catalog/**/*.ts'
  - 'components/{lesson,questions,exam}/**/*.tsx'
---

# Lessons

A lesson is data that `LessonSchema` (`lib/content/schema.ts`) validates and shared components draw. Nobody writes JSX for a lesson.

`lib/content/ai-practitioner/genai-fundamentals/tokens-and-embeddings/constants.ts` is the reference. Read it before writing another one.

## Where things live

```
lib/content/<course>/constants.ts                     the course: title, facts, modules
lib/content/<course>/blueprint.ts                     the exam's areas, weights, tasks and the pages they come from, when there is one
lib/content/<course>/exam.ts                          the practice exam, when there is one: title, minutes and the questions below
lib/content/<course>/exam-<area-id>.ts                its questions about one area
lib/content/<course>/sources.ts                       every page the course cites, and no other
lib/content/<course>/<module>/constants.ts            the module, its lesson plan and links
lib/content/<course>/<module>/<lesson>/constants.ts   one lesson
lib/catalog/constants.ts                              COURSES, the one list that drives the site
```

Folder names are the ids, which are also the URL and the key of the reader's saved progress. Never rename one after publishing. No two lessons share an id, not even in different courses, because the tests find the labs of a lesson by it.

A module's `plan` lists all its lessons in teaching order. A planned lesson shows on the course map without a link. It becomes a page when its object is added to `lessons`. Every blueprint task appears in at least one plan. In a course with no blueprint, `tasks` is `[]` in plans and objectives.

## Fields

| Field        | What it is for                                                                                                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`      | The idea of the lesson, in plain words                                                                                                                                                            |
| `summary`    | One or two sentences: what the reader will be able to do                                                                                                                                          |
| `minutes`    | Reading, labs and questions together, measured by doing the lesson                                                                                                                                |
| `objectives` | 2 to 5. Each starts with a verb the quiz can test. `tasks` names blueprint tasks from the lesson's plan. `sections` names the sections that teach it, where the quiz sends a reader who missed it |
| `sections`   | 3 to 7. One new idea each, in 1 to 8 blocks. The title says the idea                                                                                                                              |
| `takeaways`  | 3 to 6 sentences worth remembering the night before the exam                                                                                                                                      |
| `terms`      | Words the lesson defines, in both languages, with a definition a beginner understands                                                                                                             |
| `practice`   | 4 to 10 questions with a hint, easier first. Each is explained as soon as the reader answers it, and can be tried again                                                                           |
| `quiz`       | 5 to 10 new questions covering every objective. No hints and no second try at a question. Each is explained as soon as it is answered, and the last one gives the score                           |
| `flashcards` | 4 to 12 short question and answer pairs, for recall                                                                                                                                               |

Blocks: `text`, `list`, `callout` (`idea`, `careful`, `exam`), `table`, `code`, `figure`, `lab`, `check` (one question before reading on). Every lesson has at least one lab. `lib/content/schema.ts` has the exact limits for every field.

Strings accept `**strong**`, `` `code` ``, `[[term-id|shown text]]` for a word defined in `terms`, and `[^source-id]` right after the fact it supports. Nothing else, and never one inside another. Lesson and section titles, figure and code captions, and flashcards take no citations, and the name of a term takes no markup.

A `code` block shows a file, a command or a message as the reader will meet it: 40 lines of 72 characters at most, 4 to 25 in most cases. Both editions have the same lines and differ only in comments and in text a person would read. `highlight` marks the lines that the text around it explains, by number. Say what to look at before the block, not after.

## How a lesson teaches

- Start from something the reader has seen or done, then name the idea. Example first, definition second.
- Let the reader try the idea in a lab before explaining it fully. Say what to do and what to look for.
- Put a `check` after an idea that is easy to misread.
- Use a `careful` callout for a mistake beginners really make, and an `exam` callout for how the exam frames the idea. Both are rare.
- Define a word before a lab, a table or a question uses it. A word keeps one meaning in a lesson: in Spanish, «prueba» is not both a final test and an attempt.
- Say when something is true. "Always", "only" and "the more, the better" need a source that says so, or the condition that makes them true.
- A lesson follows its own advice and agrees with the ones before it. If it says not to judge a model by one week, its story does not either.
- Stay inside the exam's depth. The candidate uses AI services and does not build models, so leave out mathematics the exam guide calls out of scope.

## Questions

- A reader learns at once whether an answer is right and why, in every course: lessons, quizzes and the practice exam. What they chose is explained first, then the right option, then the rest. Only an exam that the reader chose to rehearse keeps the explanations for the end.
- `single` has four options and one right answer. `multiple` has five or more options and two or more right answers, and its prompt says how many to choose. Use only the types the course's exam has.
- Write every question from scratch. Never reproduce, rebuild or ask for real exam questions.
- The prompt holds every fact the answer depends on. If a fact that settles it appears only in `why`, two answers can be defended.
- Wrong options are mistakes a learner would make. They match the right one in length, grammar and detail.
- `why` explains each option, right or wrong, and teaches something the prompt did not say. It never just says "incorrect". The first sentence gives the reason, because the reader sees it the moment they choose.
- Order does not matter in the file. The page shuffles options with a fixed seed, so `why` never refers to "option A" or "the first one".
- Test understanding in a small situation instead of asking for a definition.

## Practice exam

A course with a blueprint can have one, as `exam` in its `constants.ts`. Its page is `/<course>/practice-exam/`, so no module takes that id. Without `exam` there is no such page and the course page offers none.

| Field       | What it is for                                                                                                                                                                         |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`     | The name of the page                                                                                                                                                                   |
| `minutes`   | What the real exam gives. The page says so and its clock counts it                                                                                                                     |
| `questions` | Any total, spread by the weights. The page mixes the areas, in another order for each attempt                                                                                          |
| `length`    | How many questions one attempt asks, when there are more than that. `questions` then holds two or more whole exams, and nobody sees one again until they have seen them all            |
| `scenarios` | The situations the questions belong to, when the exam works that way: `id`, `title` and a `text` the page shows above each of its questions. Each question names its own in `scenario` |

A question is like a lesson's, with two fields in place of `objective` and `hint`:

- `task`: the blueprint task it tests. It decides the area the question counts for.
- `lesson`: the lesson that teaches it, from any plan. The result sends a reader who missed it there.

With scenarios, the prompt still stands by itself: the situation sets the stage, and the review at the end shows only its title.

Everything under "Questions" holds here too. Its id and its situation are new: never a question of a lesson again. Only `why` takes citations, because the sources appear with the explanation. Nothing links a term, since an exam defines none.

Each area needs exactly the questions its weight gives for the total: `questionsPerArea` (`lib/content/utils.ts`) rounds down and hands the rest to the largest fractions. 65 questions at 20, 24, 28, 14 and 14% are 13, 16, 18, 9 and 9. With a bank, the split is the one of an attempt (`length`), times the number of whole exams in it. The tests name an area that has more or fewer.

## Checks

`courseIssues` (`lib/content/issues.ts`) runs in the tests and reports unknown or repeated ids, missing hints, a lesson with no lab, objectives the quiz leaves out, tasks that are missing, unknown or outside the plan, table rows with the wrong number of cells, markup that would print as typed, citations that differ between editions or are never shown, sources nothing cites, text left untranslated, a lab whose challenge starts solved or cannot be met, and markup or untranslated text in the settings of a lab. In a practice exam it also reports unknown tasks and lessons, ids a lesson already uses, areas whose number of questions does not follow their weight, a bank that is not made of whole exams, and scenarios that are repeated, unknown, missing from a question or used by none. It sees a lesson only once the module lists it in `lessons`. Add a check there when a new kind of mistake gets through.

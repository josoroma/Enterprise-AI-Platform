---
paths:
  - 'lib/labs/**/*.ts'
  - 'components/{labs,figures}/**'
  - 'hooks/use-*-lab.ts'
  - 'hooks/use-figure-playback.ts'
---

# Labs

A lab is an SVG the reader handles to see how something works. A figure is an animated SVG the reader watches. `token-splitter` is the reference lab.

## Files

```
lib/labs/schema.ts                 every lab's settings, as a Zod union on `id`
lib/labs/settings.ts               the pieces those settings share: keys, texts, findings, conditions
lib/labs/<id>/schema.ts            the settings of one lab, imported by the union. Older labs have
                                   theirs in the union's file
lib/labs/issues.ts                 the line that runs its proof
lib/labs/<id>/constants.ts         sizes, data, and <ID>_TEXT with every string in both languages
lib/labs/<id>/types.ts             state and view types
lib/labs/<id>/utils.ts             the logic and the geometry, as pure functions
lib/labs/<id>/utils.test.ts        its rules, its limits and its drawing
lib/labs/<id>/issues.ts            its proof, with issues.test.ts
hooks/use-<id>-lab.ts              state and handlers; returns everything the drawing needs;
                                   a second one is use-<id>-<part>-lab.ts
components/labs/<id>-lab.tsx       the lab; its parts are <id>-<part>.tsx
components/labs/<id>-lab.test.tsx  what a reader can do; stubs are in lib/testing/browser-stubs.ts
components/labs/lab-host.tsx       its import and the line that shows it
```

A figure has the same `lib/labs/<id>/` files, no settings and no hook of its own:

```
lib/content/schema.ts                       its id, in the `figure` block
components/figures/<id>-figure.tsx          the figure; its parts are <id>-<part>.tsx
components/figures/<id>.module.css          the animation
components/figures/<id>-figure.test.tsx     what it shows, moving and still
components/figures/figure-host.tsx          its id in the props, its import and the line that shows it
```

Both hosts load with `dynamic` and no Suspense, so the static page shows the drawing before scripts run. `components/labs/lab-host.test.tsx` opens every use of every lab in both languages, and has one row for each figure.

## Settings, proof and samples

- The schema is the contract between lessons and labs. Add optional settings instead of changing existing ones. It rejects what is wrong on sight: a repeated id, an option that does not exist.
- A lab shows the texts of its settings as they are, without markup or citations, and `courseIssues` reports any. A line in a language of its own, the same in both editions, says which in `lang`. Put that on the element that shows it: `<span lang={sample.lang}>`.
- `issues.ts` proves what only the logic can tell: the challenge is not met at the start and some setting meets it. `courseIssues` runs it on every lesson.
- **lint:** a lab takes only types from `schema.ts` and `settings.ts`, and nothing from `issues.ts`, so no settings schema and no proof reaches the browser.
- `labSample(labId, lessonId, sectionId?)` in `lib/testing/lab-sample.ts` gives a test the settings a lab has in a lesson. Add the section when a lesson uses the lab twice. Do not write settings by hand in a test, except to reach a limit the schema allows or to break a rule on purpose. While a lesson does not have the lab yet, listed or not, its settings live in `lib/testing/lab-samples/<lab>--<lesson>.json`, with `--<section>` at the end when it uses the lab twice. Delete the file when the lesson gets the lab: its settings are then read from the lesson, and a test fails if both exist.

## Shared pieces

Look here before writing your own.

| Piece                                      | What it is for                                                                                                                                                                                                                                                          |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `components/labs/lab-frame.tsx`            | Every lab. `question` goes above the drawing                                                                                                                                                                                                                            |
| `components/labs/case-stepper.tsx`         | Cases to solve one by one: arrows on a phone, the whole list in a wide lab. The question under it is `font-medium`, because the case is not                                                                                                                             |
| `components/labs/lab-picker.tsx`           | One choice among sentences too long for a segmented control                                                                                                                                                                                                             |
| `components/labs/lab-stepper.tsx`          | A process step by step: a slider and two buttons. Keep its label short ("Paso"). Pass `back` and `forward` when a step has another name, such as a week or a lap                                                                                                        |
| `components/labs/lab-goal.tsx`             | The challenge, its hint, the button that answers it and why it worked                                                                                                                                                                                                   |
| `components/ui/`                           | `Switch` for on and off, `SegmentedControl` for two or three short options, `Slider`, `Button`                                                                                                                                                                          |
| `lib/labs/constants.ts`                    | `LAB_TEXT`, the words all labs share, `OFF`, the state of what the reader left out, and `STILL_TRANSITION`, for motion that is reduced                                                                                                                                  |
| `lib/labs/rules.ts`                        | Rules in the settings: `firstMatch`, `holds`, `allChoices`. For proofs: `unmet`, `onlyLowest`                                                                                                                                                                           |
| `lib/labs/learning.ts`, `lib/labs/text.ts` | Training a boundary, fitting a curve; `wrapLines` for text in an SVG                                                                                                                                                                                                    |
| `lib/format/utils.ts`                      | Every number the reader sees: `formatNumber`, `formatMoney` ("36 dólares", "$36"), `formatPercent` and `formatTime`, from seconds to years. `formatList` joins names in a row, with no comma before "and"; `quote`, `lowerFirst` and `upperFirst` fit one in a sentence |
| `lib/labs/numbers.ts`, `lib/labs/axis.ts`  | `round` for places in a drawing, `clamp`; `roundStep`, the space between the marks of an axis                                                                                                                                                                           |
| `lib/labs/cases.ts`, `lib/labs/keys.ts`    | `nextLeft`, the next case to solve; `shownCase`, what to scroll to after a case changes. `stepByKey`: where the arrows, Home and End go in a list that is one stop for Tab                                                                                              |
| `lib/random/utils.ts`                      | `seeded`, `seededShuffle`, and `bell` for invented data                                                                                                                                                                                                                 |

## What a lab has

`LabFrame` gives every lab the same parts, in this order:

1. A title and one sentence that says what to do.
2. The question, when the reader answers one: the case, what is asked and the buttons that answer it.
3. The drawing.
4. The controls, each with a visible label.
5. A reading: one or two sentences that say what the reader is seeing now.
6. The "Simulated" note, when anything shown is not real output from a real service. It says what was simplified.

A phone shows the same order: case, question and buttons, drawing, controls, reading. Keep the case and the question short, so the reader answers and sees the drawing change without scrolling.

Include a goal with a clear end ("find the setting that…") when the idea has one. Show it with `components/labs/lab-goal.tsx` at the end of the controls. Once it is reached, its text says why it worked. It announces the result itself, so the reading does not repeat it. Nobody meets a goal by dragging a slider past the answer: pass `onGuess` to `LabGoal`, which then shows the button that gives the current value as the answer. What was wrong with an answer goes in the reading, which is announced. The hint is not. In a lab with "Start over" (`LAB_TEXT.restart`), a goal once met stays met until then.

## Rules

- Handling something changes the drawing at once. The animation shows how it got there and never blocks the next action.
- Everything works by touch, mouse and keyboard. What dragging does, arrow keys or a button also do.
- Prefer a UI SDK slider, segmented control or button. An SVG shape that acts as a control has a role, a name, `tabIndex={0}` and key handling.
- Set `touch-action` so dragging in a lab does not fight page scrolling.
- The drawing has a `viewBox`, uses theme classes, and stays readable at 375px. Text in it is at least 12px on screen. If it cannot fit, lay it out again for narrow screens instead of shrinking it: about 310 units wide there, and a wide drawing from `@xl` or `@2xl` on, 640 units in most labs. A drawing wider than its box is shrunk, so size its text for 12px at the width where it takes over.
- Color never carries meaning alone.
- The same settings always give the same result. Use `seeded` from `lib/random/utils` for anything that looks random.
- No network, no credentials, no real model calls.
- Numbers that come from a real service are cited in the lesson. Invented ones are covered by the "Simulated" note.

## Figures

`FigureFrame` gives a figure its caption and its pause button, and `useFigurePlayback` says when it runs. A figure shows one process in a loop of 6 to 12 seconds, starts only when visible, freezes in place when paused, and shows its complete final state when motion is reduced.

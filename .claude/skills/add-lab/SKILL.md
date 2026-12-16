---
name: add-lab
description: Build an interactive SVG lab or an animated figure - settings schema, tested logic, hook, component - register it, and check it by touch, mouse and keyboard in both languages and color schemes.
when_to_use: When asked to add or rebuild a lab, simulator, interactive drawing or animated figure, or when a lesson needs one that does not exist.
argument-hint: '<lab-id>'
---

# Add a lab

Target: $ARGUMENTS

Read `.claude/rules/labs.md` and `design.md`, then all the files of the reference lab, `token-splitter`, or of the reference figure, `token-journey`. Follow the `ui-sdk` skill for controls.

1. **Say the idea in one sentence**, and the action that shows it: "Turning the question vector changes which documents are nearest." If no action shows it, it is a figure, or text.
2. **Decide what is real.** Prefer a small real algorithm on small data to a canned animation. List what is simplified. That list becomes the "Simulated" note.
3. **Settings.** Write the schema in `lib/labs/<lab-id>/schema.ts` from the pieces in `lib/labs/settings.ts`, and add it to the union in `lib/labs/schema.ts`. Keep only what a lesson needs to choose. For each lesson that will use the lab and does not have it yet, put its settings in `lib/testing/lab-samples/<lab-id>--<lesson-id>.json`.
4. **Logic.** Write `utils.ts` and its tests before any drawing: the rules, the limits, odd input, and geometry that stays inside the `viewBox` at both widths. Take the settings of a test from `labSample`.
5. **Proof.** If the lab has a challenge, write `issues.ts` and its test: it is not met at the start, and some setting meets it. Run it from `lib/labs/issues.ts`.
6. **Hook.** State and handlers, returning a view the component can draw without deciding anything.
7. **Component.** `LabFrame` with the question, drawing, controls and reading, from the shared pieces in `labs.md`. Add its import and the line that shows it to `lab-host.tsx`. `lab-host.test.tsx` then opens the lab in every lesson on its own.
8. **Try it.** No page shows a lab until a lesson uses it. Run this in the background, with a free port other than 3210 and a new folder outside the project:

   ```bash
   node .claude/skills/add-lab/scripts/preview-lab.mjs <lab-id> <port> <new-folder>
   ```

   `/preview/` and `/en/preview/` then show the lab with the settings of every lesson that uses it, and follow your changes to its files. Try it in both languages and both color schemes: at 375px by touch, at full width by mouse, then with the keyboard only, then with reduced motion. Read the drawing's text alternative after each action. Stop the script and delete the folder when you finish.

9. **Check.** `npx prettier --write` on your files, then `npm run check`.

A figure follows the same steps without settings, hook or controls. Add its id to the `figure` block in `lib/content/schema.ts`. Its components go in `components/figures/`, inside `FigureFrame`. Add its id, its import and the line that shows it to `figure-host.tsx`, and a row to `lab-host.test.tsx`. The script shows only labs: to try a figure, add `{ kind: 'figure', figure: '<id>', caption: { es: '…', en: '…' } }` for a while to the reference lesson, and remove it before you finish.

# Enterprise AI Platform

A catalog of free, interactive courses in Spanish and English, published as a static site on GitHub Pages. "AI architecture with Claude" prepares developers for the Claude Certified Architect – Foundations exam (CCAR-F). "AI foundations" prepares beginners for the AWS Certified AI Practitioner exam (AIF-C01). Both are independent: not affiliated with Anthropic or AWS, no logos of theirs, no real exam questions.

Spanish is the default edition at `/`. English is at `/en/` with the same ids in the URL. Code, comments and these harness files are in English.

Two libraries are newer than what you remember, so read their docs before writing code with them:

- **Next.js 16** differs from older versions in APIs, conventions and file names. Its guides are in `node_modules/next/dist/docs/`; `llms.txt` there lists them.
- **UI SDK:** follow the `ui-sdk` skill and read `node_modules/@ui-sdk/react/docs/llms.txt`.

## Commands

| Command                      | What it does                                                             |
| ---------------------------- | ------------------------------------------------------------------------ |
| `npm run dev -- --port 3210` | Dev server (also `course-dev` in `.claude/launch.json`)                  |
| `npm run check`              | Prettier, ESLint, route types and `tsc`, Vitest. Passes before work ends |
| `npm run build`              | Static export to `out/`                                                  |
| `npm start`                  | Serves `out/` the way GitHub Pages does (`--port`, `--base`)             |

To try the GitHub Pages build locally:

```bash
PAGES_BASE_PATH=/Enterprise-AI-Platform npm run build && npm start -- --base /Enterprise-AI-Platform
```

`npm start` stops when `out/` was built for another base path. Run a plain `npm run build` before using `course-static` in `.claude/launch.json`.

A push to `main` runs `.github/workflows/pages.yml`, which checks, builds and publishes the site. Do not commit, push or deploy unless asked.

## Layout

```
app/
  theme.css                design tokens and the one link between them and the color scheme
  globals.css              Tailwind's names for the tokens, and base styles
  (es)/                    Spanish edition at /: layout, home, about, [course]/[module]/[lesson]
  en/                      English edition: the same pages with locale='en'
  global-not-found.tsx     the bilingual 404
components/
  ui/                      our styled wrappers around UI SDK
  layout/ course/ lesson/ questions/ exam/ labs/ figures/
hooks/                     all state, effects and handlers, one hook per file
lib/
  catalog/                 the list of courses, and the functions that build routes and navigation
  content/                 the lesson schema, its checks, and every course:
    <course>/<module>/<lesson>/constants.ts
  course/ lesson/ questions/ exam/  the interface text and pure functions behind those pages
  labs/                    each lab's settings schema, data and logic; settings.ts has the shared pieces
  progress/                the Zustand store and the pure functions behind it
  i18n/ design/ format/ random/ site/ testing/
docs/
  design/design-common.md  the Luma tokens and the Josoroma logo, as given
  glossary.md              AWS, Claude and AI terms in both languages
eslint/project-rules.mjs   the rules marked **lint** in .claude/rules/
```

## Rules

The rules are in `.claude/rules/`. Each one loads when you read or edit a file it covers, so nothing loads them while you only plan or search. Read the ones your task touches first.

| Rule              | What it covers                                                                  |
| ----------------- | ------------------------------------------------------------------------------- |
| `architecture.md` | Pages, components, hooks and pure functions; server and browser; saved progress |
| `code-style.md`   | Names, exports, imports, types and comments                                     |
| `design.md`       | Color tokens, type, layout, the logo, UI SDK, motion and accessibility          |
| `lessons.md`      | The fields of a lesson, its markup, how it teaches, and its questions           |
| `labs.md`         | The files and parts of a lab or a figure, and how it must behave                |
| `sources.md`      | Citations, originality, naming companies, and facts that expire                 |
| `writing.md`      | The voice of the Spanish and English text, and patterns to avoid                |

## Who does what

| Task                     | Skill                | Agent                                           |
| ------------------------ | -------------------- | ----------------------------------------------- |
| Add a course             | `/add-course`        |                                                 |
| Write a lesson           | `/add-lesson`        | `lesson-author`                                 |
| Build a lab              | `/add-lab`           | `lab-author`                                    |
| Edit copy                | `/review-copy`       | `copy-editor`                                   |
| Check facts and answers  | `/refresh-facts`     | `fact-checker` (reports, does not edit)         |
| Check code against rules | `/check-conventions` | `conventions-reviewer` (reports, does not edit) |

Several authors can work at once when each owns a different lesson or lab. Shared files (`lib/content/schema.ts`, `lib/labs/schema.ts`, `lib/labs/settings.ts`, `lib/labs/issues.ts`, `lib/labs/constants.ts`, `lib/format/utils.ts`, `lib/testing/lab-sample.ts`, `components/labs/lab-host.tsx`, `components/figures/figure-host.tsx`, a module's `plan`) have one owner at a time. A lesson author adds only its own lines to `sources.ts` and its module's `constants.ts`.

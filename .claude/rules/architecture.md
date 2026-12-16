---
paths:
  - '{app,components,hooks,lib}/**/*.{ts,tsx}'
---

# Architecture

`eslint/project-rules.mjs` enforces the lines marked **lint**.

## Who holds what

- **Pages** (`app/**`) find the data in the catalog and render one view with a `locale`. The Spanish and English page of a route differ only in that prop.
- **Components** render. **lint:** no React state or effect hooks, no store, one component per file, nothing else declared beside it. A component may call a hook from `hooks/` and a pure function from `lib/`.
- **Hooks** hold state, effects and handlers, and return what the component shows. **lint:** one hook per file, named after it.
- **Pure functions** (`lib/<area>/utils.ts`) hold the logic. Anything that decides whether an answer is right, computes a score or places something in a drawing has a test next to it.

A `lib/<area>/` folder uses these names: `constants.ts` (data and text), `types.ts`, `schema.ts` (Zod and its inferred types), `issues.ts` (checks that only tests run), `utils.ts` (pure functions), `store.ts`, and `<name>.test.ts`. Where one folder has functions about several subjects, the file is named after the subject: `lib/labs/rules.ts`.

## Server and browser

- Components are server components by default. Add `'use client'` to a component only when it calls a hook or passes a handler.
- The site is a static export. Nothing runs at request time: no server actions, cookies, redirects or `searchParams` on the server.
- **lint:** only server files in `app/`, `lib/catalog`, `lib/content` and `lib/testing` import `lib/catalog/constants` or a course's files. Pass the lesson, question or lab settings down as props, so a page downloads only its own content.
- **lint:** `zod`, `lib/content/schema`, every `schema.ts` of a lab, `lib/labs/settings` and every `issues.ts` are imported for more than their types only by other `schema.ts` and `issues.ts` files, `lib/labs/settings.ts`, `lib/catalog`, `lib/testing` and tests. The lesson and lab schemas check the content before it is published, and a reader should not download them. `lib/progress/schema.ts` is different: it reads what the device saved, so every page with the header already loads Zod.
- **lint:** only tests import `lib/testing`.
- Functions do not cross from a server component to a client one. Pass data.
- Dynamic routes export `generateStaticParams` and `dynamicParams = false`, and await `params`.
- `next/link` adds the base path. Plain `<a href>`, `<img src>` and metadata icons do not, so avoid them for internal addresses.
- A list of lesson links sets `prefetch={false}`: prefetching downloads each lesson in full.

## Rendering is deterministic

- **lint:** no `Math.random()` anywhere. Use `seededShuffle` from `lib/random/utils`. `Date.now()` and `new Date()` only in hooks, inside an effect or a handler.
- Saved progress loads after hydration (`useProgressHydration`), so the first client render always matches the static page. Until then a component shows the empty state, never a spinner.
- The one exception is a page where the empty state would offer something wrong. The exam cannot offer a start while another attempt may be open, so until then it says in one line what it is looking for.

## Progress

- One Zustand store, `lib/progress/store.ts`, keyed by course id and then lesson id, saved in `localStorage`. Nothing leaves the device.
- Components read it through hooks that select the smallest value they need.
- Changing the saved shape means raising `PROGRESS_VERSION`, adding a step to `migrateProgress` and a test that loads data saved by the version before.

## Languages

- Reader-facing text is `Localized`: `{ es, en }`, both always present. Schemas reject a missing or blank one.
- Interface text lives in a `<AREA>_TEXT` constant in `lib/<area>/constants.ts`, never inline in JSX.
- `locale` is a prop all the way down. Internal addresses go through `localePath(path, locale)`.
- Numbers and dates go through `lib/format/utils`.

## Adding a course

A course is content plus one entry in `lib/catalog/constants.ts`. If a new course seems to need a component change, the component was assuming something about the first course: fix that assumption, and cover it with `lib/testing/fixture-course.ts`.

---
paths:
  - '**/*.{ts,tsx,mjs}'
---

# Code style

Prettier formats: no semicolons, single quotes, 80 columns, sorted Tailwind classes. Run `npx prettier --write` on your files instead of formatting by hand.

- **lint:** file and folder names are kebab-case. `lesson-header.tsx` exports `LessonHeader`; `use-quiz.ts` exports `useQuiz`.
- **lint:** one component per file. A file in `components/ui/` may export a family that shares its name: `Dialog`, `DialogTitle`.
- **lint:** named exports. Only files Next.js loads by name (`page`, `layout`, `sitemap`…) export a default.
- **lint:** imports go through `@/`.
- External packages come first, then a blank line, then `@/` imports.
- **lint:** no `any`. Type-only imports use `import type`.
- No `!` on a value that can be missing. Narrow it. `noUncheckedIndexedAccess` is on.
- Prefer `type` aliases and unions of strings over interfaces and enums. Infer types from Zod schemas.
- Join classes with `cn` from `lib/design/cn`.
- Comments say why, in one or two lines when that is enough and never more than five. Code that needs a comment to say what it does needs a better name.
- Add a dependency only when the platform, UI SDK or a few lines of code cannot do the job. Pin its exact version.

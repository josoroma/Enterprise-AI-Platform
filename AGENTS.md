# Agents

Read `CLAUDE.md` first. It holds the commands and the layout, and lists the rules in `.claude/rules/`. Read the ones that cover the files you will change: only Claude Code loads them by itself.

Before using UI SDK, follow the `ui-sdk` skill in `.claude/skills/ui-sdk` and read `node_modules/@ui-sdk/react/docs/llms.txt`. To build a component it does not ship, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

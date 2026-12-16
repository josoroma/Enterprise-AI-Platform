# Enterprise AI Platform

Cursos gratuitos e interactivos sobre inteligencia artificial, en español y en inglés. Free, interactive courses about artificial intelligence, in Spanish and English.

**Open it: [josoroma.github.io/Enterprise-AI-Platform](https://josoroma.github.io/Enterprise-AI-Platform/)**

There are two courses:

- **AI architecture with Claude** prepares people who design or build applications for the Claude Certified Architect – Foundations exam (CCAR-F).
- **AI foundations** prepares beginners for the AWS Certified AI Practitioner exam (AIF-C01).

Each lesson has drawings you can handle, a quiz, flashcards, and questions that explain every answer as soon as you choose it. Each course ends with a practice exam. Everything runs in the browser: there is no account, no server and no call to a real model. Your progress stays in your browser.

This is an independent project. It is not affiliated with, sponsored by or endorsed by Anthropic or Amazon Web Services. Claude and Anthropic are trademarks of Anthropic, PBC. AWS and the names of its services and certifications are trademarks of Amazon.com, Inc. or its affiliates. The questions are original and are not taken from any exam.

## Run it

You need Node.js 24.

```bash
npm ci
npm run dev -- --port 3210
```

`npm run check` runs formatting, lint, types and tests. `npm run build` writes the static site to `out/`, and `npm start` serves it.

## Publish it

Pushing to `main` runs [.github/workflows/pages.yml](.github/workflows/pages.yml). It checks the project, builds it for the repository's address and publishes it. Before the first run, open the repository's **Settings → Pages** and choose **GitHub Actions** as the source.

## Add to it

The project is set up for [Claude Code](https://claude.com/claude-code): [CLAUDE.md](CLAUDE.md) explains the layout, and `.claude/` holds the rules, agents and skills.

| To do this                             | Use                  |
| -------------------------------------- | -------------------- |
| Add a course                           | `/add-course`        |
| Write a lesson that is already planned | `/add-lesson`        |
| Build an interactive drawing           | `/add-lab`           |
| Edit the text                          | `/review-copy`       |
| Check facts, dates and links           | `/refresh-facts`     |
| Check the code against the rules       | `/check-conventions` |

A course is data. Adding one means adding a folder under `lib/content/` and an entry in `lib/catalog/constants.ts`.

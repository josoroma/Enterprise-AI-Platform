---
paths:
  - 'lib/content/**/*.ts'
  - 'docs/**'
---

# Sources and originality

## Our own words

- Use a source for scope and facts. Write the explanation, the example, the drawing and the question from scratch.
- Do not copy or closely paraphrase AWS documentation, the Coursera course, AWS training or any book. Do not follow another course's order.
- Never use, rebuild or ask for real exam questions. The AWS Certification Program Agreement makes them confidential.

## Naming AWS

- The course is independent, and `notice` says so on every course page.
- Use AWS names in plain text to state facts. Use no AWS logo, icon, badge or certification mark, and nothing that suggests AWS endorses the course.
- An AWS name never becomes part of a product or course name. Put our name first, then a relation: "AI foundations, a study course for the AWS Certified AI Practitioner exam".
- Keep AWS names out of meta descriptions and keywords.

## Every fact has a source

Cite with `[^source-id]` right after the sentence. The source is in `lib/content/<course>/sources.ts`:

```ts
{
  id: 'bedrock-count-tokens',
  title: 'Monitor your token usage by counting tokens before running inference',
  publisher: 'AWS',
  url: 'https://docs.aws.amazon.com/…',
  published: '2026-10-29', // only when the page shows a date
  accessed: '2026-12-15',  // the day someone opened it and read the fact
}
```

- Cite a page only after opening it and finding the fact there. Never invent an address, a date or a number. If it cannot be confirmed, leave it out.
- Keep the title as the page gives it. Add `lang: 'es'` after it when it is in Spanish. A learning link has `lang` when both editions keep the same title. Screen readers need it to pronounce the title.
- Prefer primary sources: the exam guide, AWS documentation, the original paper. Use a blog post only for something no primary page says.
- Say what a fact applies to. "4.7 characters per token" is one model, in English. It is not a property of tokens.
- A page that returns 200 is not proof. AWS Skill Builder sends the same shell for addresses that do not exist, so open those links in a browser.

## Facts that expire

Prices, limits, model lists, service names, exam details and exam weights change.

- Put the date in the sentence when the number can change: "read on December 15, 2026". Better, teach the idea with a number that does not expire.
- Keep changing facts out of quizzes and flashcards.
- `reviewed` on a lesson and a course is the day its facts were last checked. `/refresh-facts` updates it with `accessed`.
- When the exam guide changes, update `blueprint.ts` first. The tests then list the tasks no lesson covers.

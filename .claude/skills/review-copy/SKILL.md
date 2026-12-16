---
name: review-copy
description: Edit course text in Spanish and English so it reads as if a person wrote it. Applies humanizer to the English and the writing rule's own list to the Spanish, and checks that numbers, dates, product names, citations, term links and answers did not change.
when_to_use: After writing or changing any reader-facing text, or when asked to humanize, edit or polish copy.
argument-hint: '<file or folder>'
---

# Review copy

Target: $ARGUMENTS

Read `.claude/rules/writing.md` and `docs/glossary.md`.

1. **Snapshot.** Record what must not change, once for each file you will edit:

   ```bash
   node .claude/skills/review-copy/scripts/facts.mjs save <file>
   ```

2. **Spanish.** Read only the `es` strings, in the order a reader meets them. Mark each match with the Spanish list in `writing.md`. Rewrite the sentence, not the word. Then check usted, regional words, literal translations and the glossary.
3. **English.** Follow the `humanizer` skill on the `en` strings, with the voice described in `writing.md`. Its "what to protect" section applies to both languages.
4. **Compare the editions.** They say the same thing with the same strength. Where one is clearer, improve the other.
5. **Read it aloud.** Long sentences, repeated openings and stiff phrases show up here. Read the questions too: a right answer that is longer or better written than the wrong ones gives itself away.
6. **Compare the facts**, for each of those files:

   ```bash
   node .claude/skills/review-copy/scripts/facts.mjs compare <file>
   ```

   It fails if an id, number, month, product name, citation, term link, `{slot}`, code sample or right answer changed, or if two numbers in a text traded places. Explain each difference you keep, for example a number written out as a word. It cannot see a changed unit, a lost "not" or a weaker claim. Read the diff for those.

7. Run `npx prettier --write` on the files you edited, then `npm run check`.

If a fact looks wrong, do not fix it here. Report it.

---
name: check-conventions
description: Check the current change against the project's rules and try it in the browser in both languages, both color schemes and at 375px, then fix what fails.
when_to_use: After changing code, before saying the work is done, or when asked to check conventions.
argument-hint: '[<path>]'
---

# Check conventions

Target: $ARGUMENTS (the uncommitted change when empty)

1. Run `npm run check`, then `npm run build`. Fix failures at their cause. Do not turn a rule off for one line unless the rule is wrong, and then change the rule, its line in `.claude/rules/` and `eslint/project-rules.test.ts` together.
2. Have `conventions-reviewer` read the change. Fix what it reports, or say why it does not apply.
3. Open each page the change affects:

   | Language | Color scheme | Width          |
   | -------- | ------------ | -------------- |
   | Spanish  | light, dark  | 375px, desktop |
   | English  | light, dark  | 375px, desktop |

   Look for sideways scrolling, clipped text (Spanish runs longer), a wrong or missing translation, console errors and a theme flash on reload. Go through the page once with the keyboard only, and once with reduced motion.

4. If content changed, run the `fact-checker` agent too.

Report what you checked, what you fixed and what you could not check.

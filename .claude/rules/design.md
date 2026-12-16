---
paths:
  - 'app/**/*.{css,svg,tsx}'
  - 'components/**/*.{css,tsx}'
  - 'lib/design/**'
  - 'lib/labs/**'
---

# Design

The tokens and the logo come from `docs/design/design-common.md` and are used exactly as given. `lib/design/theme.test.ts` compares them.

## Color

- `app/theme.css` is the only file with color values, apart from the logo, and the only one that reads the color scheme. It holds each token's light and dark value in `light-dark()`. UI SDK writes the reader's choice (light, dark or system) to `data-color-scheme` on `<html>`, which picks one before the first paint.
- **lint:** components use theme classes (`bg-card`, `text-muted-foreground`, `fill-signal`). No hex, no Tailwind palette classes.
- Never branch on the color scheme in JavaScript. Tokens already switch. Use the `dark:` variant, defined in the same file, only when a token cannot express the difference.

Some Luma pairs miss WCAG AA, so each token has a job:

| Use                                                        | Token                            | Not                                       |
| ---------------------------------------------------------- | -------------------------------- | ----------------------------------------- |
| Links, focus rings, progress, lab marks                    | `signal`                         | `primary` (2.2:1 as text in dark), `ring` |
| Filled buttons                                             | `primary` + `primary-foreground` |                                           |
| Right answers                                              | `success`                        | `chart-1`, `chart-2` as text in light     |
| Wrong answers                                              | `destructive`                    |                                           |
| Secondary text on `background` and `card`                  | `muted-foreground`               |                                           |
| Any text on `muted`, `secondary`, `accent`, hover included | `foreground`                     | `muted-foreground` (4.3:1 in light)       |

On a tint such as `bg-signal/10`, body text is `foreground`. Right and wrong always carry an icon or a word as well as a color.

## Type and layout

- Figtree for text (`font-sans`) and JetBrains Mono for tokens, vectors and code (`font-mono`), both self-hosted by `next/font`.
- Reading text is 17 to 18px with a line length of about 68 characters. Labs and tables may be wider than the text.
- Headings are sentence case. No all-caps labels, no emoji, no decorative gradients.
- Layouts work from 375px wide. A wide table or drawing scrolls inside its own box; the page never scrolls sideways.
- Touch targets are at least 44px. Two controls never sit closer than 8px.

## Logo

`components/layout/josoroma-logo.tsx` holds the artwork as given, with its own colors. It appears once per page, in the header or at the top of the 404 page, because its `title` and `desc` ids are fixed. Do not recolor, crop or animate it. The one exception is `app/icon.svg`, the J of the logo in its own color, because the full wordmark cannot be read at icon size.

No logos, icons or badges of the companies a course talks about, and nothing that imitates the look of their sites.

## UI SDK

- Wrap a UI SDK component in `components/ui/<name>.tsx` before using it, and use the wrapper everywhere. `Preferences` draws nothing, so `components/layout/site-preferences.tsx` uses it directly. Plain HTML is better when it already does the job: `<details>`, `<hr>`, links that act as tabs.
- Style states with the attributes UI SDK sets (`data-checked:`, `data-selected:`, `data-disabled:`), not with class names computed in JavaScript. A misspelled one fails silently, so check it in the browser.
- Content in a closed panel is missing from the static HTML unless it is kept mounted or `hiddenUntilFound`.

## Motion

- Motion shows how something works or confirms an action. Nothing moves only to decorate.
- `prefers-reduced-motion` gets the end state at once. CSS handles it in `globals.css`; a hook that animates reads `useLessMotion`. Motion's own `useReducedMotion` breaks hydration on static pages.
- Anything that moves by itself for more than five seconds has a pause button next to it.

## Accessibility

- Everything works by keyboard, in reading order, with a visible focus ring.
- A control has a visible label or an `aria-label` in the page's language.
- Contrast themes remove fills and draw borders. A button, bar or mark made only of a fill also has a transparent border or outline.
- A drawing has a text alternative that says what it shows now, not only what it is. A change the reader caused is announced once, in an `aria-live='polite'` line.

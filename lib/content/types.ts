/** Light markup inside a lesson string, ready to render. */
export type RichNode =
  | { kind: 'text'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'term'; termId: string; text: string }
  | { kind: 'cite'; sourceId: string }

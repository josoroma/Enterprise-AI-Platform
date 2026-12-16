import type { Locale } from '@/lib/i18n/types'
import { PARTS } from '@/lib/labs/command-run/constants'
import type { CommandRunSpec } from '@/lib/labs/command-run/schema'
import type {
  CommandLine,
  Option,
  Part,
  Token,
} from '@/lib/labs/command-run/types'
import { chosenOption } from '@/lib/labs/command-run/utils'
import { quote } from '@/lib/format/utils'
import type { Choices } from '@/lib/labs/rules'

/** `-p` goes right after `claude`, where everybody writes it. */
const PRINT = '-p'

/**
 * The whole command, ready to paste in a shell. Every line but the last ends in
 * a backslash, and the prompt keeps its sentences in the order of the parts.
 */
export const writeCommand = (
  spec: CommandRunSpec,
  choices: Choices,
  locale: Locale,
): CommandLine[] => {
  const pieces = PARTS.flatMap((part) => {
    const adds = chosenOption(spec, choices, part)?.adds
    return adds ? [{ part, adds }] : []
  })
  const pick = (
    read: (adds: Option['adds']) => string | readonly string[] | undefined,
  ): Token[] =>
    pieces.flatMap(({ part, adds }) =>
      [read(adds) ?? []].flat().map((text) => ({ text, part })),
    )
  const plain = (text: string): Token => ({ text, part: null })

  const flags = pick((adds) => adds.flags)
  const lines: Token[][] = [
    [
      plain('cat '),
      ...pick((adds) => adds.file).flatMap((file) => [file, plain(' ')]),
      plain(spec.file),
    ],
    [
      plain('  | '),
      ...pick((adds) => adds.before).flatMap((before) => [before, plain(' ')]),
      plain('claude '),
      ...flags
        .filter(({ text }) => text === PRINT)
        .flatMap((flag) => [flag, plain(' ')]),
      plain(`"${spec.prompt[locale]}`),
      ...pick((adds) => adds.sentence?.[locale]).flatMap((sentence) => [
        plain(' '),
        sentence,
      ]),
      plain('"'),
    ],
    ...flags
      .filter(({ text }) => text !== PRINT)
      .map((flag) => [plain('  '), flag]),
  ]
  return lines.map((line, index) =>
    index < lines.length - 1 ? [...line, plain(' \\')] : line,
  )
}

/** What an option adds, as its own button shows it: one line for each piece. */
export const writeOption = (
  { adds: { before, file, flags = [], sentence } }: Option,
  locale: Locale,
): string[] => [
  ...(before ? [before] : []),
  ...(file ? [`cat ${file} …`] : []),
  ...flags,
  ...(sentence ? [quote(sentence[locale], locale)] : []),
]

/** The command as one text, for tests and for whoever copies it. */
export const commandText = (lines: readonly CommandLine[]): string =>
  lines.map((line) => line.map(({ text }) => text).join('')).join('\n')

export const isPart = (value: string | null): value is Part =>
  PARTS.some((part) => part === value)

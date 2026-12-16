import { LOCALES } from '@/lib/i18n/constants'
import type { TokenSplitterSpec } from '@/lib/labs/schema'
import { SAVED_TOKENIZER } from '@/lib/labs/token-splitter/constants'
import {
  findGoalWord,
  loadTokenizer,
  splitText,
} from '@/lib/labs/token-splitter/utils'

const { merges } = loadTokenizer(SAVED_TOKENIZER)

/** The reader has to find the word, so no sample may give it away. */
export const tokenSplitterIssues = ({ samples }: TokenSplitterSpec): string[] =>
  samples.flatMap(({ id, text }) =>
    LOCALES.flatMap((locale) => {
      const split = splitText(text[locale], merges)
      const word = findGoalWord(split, split.stages.length - 1)
      return word === null
        ? []
        : [
            `The sample "${id}" already meets the challenge in ${locale}: ${word}`,
          ]
    }),
  )

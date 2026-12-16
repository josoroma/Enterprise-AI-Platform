import { Fragment } from 'react'

import { LONGEST_WHOLE_CODE } from '@/lib/lesson/constants'

type CodeWordsProps = { text: string }

/**
 * Code inside a sentence, which may go on to the next line only between words.
 * A browser also breaks it after a hyphen, and `--max-turns` cut in two reads
 * like another flag. A table on a phone has no room for that, and there the
 * code starts its line, so only its end moves down.
 */
export const CodeWords = ({ text }: CodeWordsProps) =>
  text.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? ' ' : null}
      {word.includes('-') && word.length <= LONGEST_WHOLE_CODE ? (
        <span className='whitespace-nowrap max-sm:in-[table]:whitespace-normal'>
          {word}
        </span>
      ) : (
        word
      )}
    </Fragment>
  ))

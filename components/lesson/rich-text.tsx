import { Citation } from '@/components/lesson/citation'
import { CodeWords } from '@/components/lesson/code-words'
import { TermPopover } from '@/components/lesson/term-popover'
import type { Source, Term } from '@/lib/content/schema'
import { parseRichText } from '@/lib/content/utils'
import type { Locale } from '@/lib/i18n/types'
import { sourceNumber } from '@/lib/lesson/utils'

type RichTextProps = {
  text: string
  terms: Term[]
  /** The sources the lesson cites, in the order that numbers them. */
  sources: Source[]
  locale: Locale
}

/**
 * Light markup as inline elements, safe inside a paragraph. With no terms or
 * sources it has nothing to press, which is what a label or a button needs.
 */
export const RichText = ({ text, terms, sources, locale }: RichTextProps) =>
  parseRichText(text).map((node, index, nodes) => {
    switch (node.kind) {
      case 'text':
        return node.text
      case 'strong':
        return (
          <strong key={index} className='font-semibold'>
            {node.text}
          </strong>
        )
      case 'code':
        return (
          <code
            key={index}
            className='rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground'
          >
            <CodeWords text={node.text} />
          </code>
        )
      case 'term': {
        const term = terms.find((item) => item.id === node.termId)
        if (!term) return node.text
        return (
          <TermPopover
            key={index}
            term={term}
            shown={node.text}
            locale={locale}
          />
        )
      }
      case 'cite': {
        const number = sourceNumber(sources, node.sourceId)
        if (number === null) return null
        return (
          <Citation
            key={index}
            sourceId={node.sourceId}
            number={number}
            isAdjacent={nodes[index - 1]?.kind === 'cite'}
            locale={locale}
          />
        )
      }
    }
  })

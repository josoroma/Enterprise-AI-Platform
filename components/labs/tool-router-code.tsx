import { splitCode } from '@/lib/labs/tool-router/texts'

type ToolRouterCodeProps = { text: string; codeWords?: readonly string[] }

/** A sentence with the names of tools and values in the font of code. */
export const ToolRouterCode = ({ text, codeWords }: ToolRouterCodeProps) =>
  splitCode(text, codeWords).map((piece, index) =>
    piece.isCode ? (
      <code key={`${index}-${piece.text}`} className='font-mono text-[0.92em]'>
        {piece.text}
      </code>
    ) : (
      piece.text
    ),
  )

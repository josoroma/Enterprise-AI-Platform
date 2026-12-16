import { CodeExplorerPicture } from '@/components/labs/code-explorer-picture'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { CODE_EXPLORER_TEXT } from '@/lib/labs/code-explorer/constants'
import type { SceneView } from '@/lib/labs/code-explorer/types'

type CodeExplorerDrawingProps = { locale: Locale; scene: SceneView }

/** The program, file by file, and the context under it. */
export const CodeExplorerDrawing = ({
  locale,
  scene,
}: CodeExplorerDrawingProps) => (
  <figure className='mx-auto grid w-full max-w-[26rem] grid-cols-[minmax(0,1fr)] content-start gap-2 @[40rem]:max-w-none'>
    <div role='img' aria-label={scene.description}>
      <CodeExplorerPicture
        drawing={scene.narrow}
        scene={scene}
        className='@[40rem]:hidden'
      />
      <CodeExplorerPicture
        drawing={scene.wide}
        scene={scene}
        className='hidden @[40rem]:block'
      />
    </div>
    <figcaption className='text-sm leading-snug text-pretty text-muted-foreground'>
      {pick(CODE_EXPLORER_TEXT.key, locale)}
    </figcaption>
  </figure>
)

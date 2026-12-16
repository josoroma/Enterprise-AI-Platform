import { cn } from '@/lib/design/cn'
import { SIDE } from '@/lib/labs/diffusion-steps/constants'
import type { Ink } from '@/lib/labs/diffusion-steps/types'

type DiffusionStepsPictureProps = {
  /** Null draws the empty place of a picture that is not there yet. */
  inks: Ink[] | null
  className?: string
}

/**
 * A picture keeps its own light and dark, like a photo: in a dark theme, its
 * night sky would turn white. The attribute gives it the light tokens, and the
 * class holds them in a contrast theme, where theme.css undoes the attribute.
 */
export const DiffusionStepsPicture = ({
  inks,
  className,
}: DiffusionStepsPictureProps) => (
  <div
    className={cn(
      'overflow-hidden border',
      inks ? 'border-foreground/30' : 'border-dashed border-foreground/50',
      className,
    )}
  >
    <svg
      data-color-scheme='light'
      viewBox={`0 0 ${SIDE} ${SIDE}`}
      shapeRendering='crispEdges'
      className='block w-full scheme-light! forced-color-adjust-none'
    >
      {inks ? (
        <g className='transition-opacity duration-300 starting:opacity-0'>
          <rect width={SIDE} height={SIDE} className='fill-background' />
          {inks.map(({ shade, path }) => (
            <path
              key={shade}
              d={path}
              fillOpacity={shade}
              className='fill-foreground'
            />
          ))}
        </g>
      ) : null}
    </svg>
  </div>
)

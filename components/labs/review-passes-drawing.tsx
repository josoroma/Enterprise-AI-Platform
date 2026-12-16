import { ReviewPassesBadge } from '@/components/labs/review-passes-badge'
import { ReviewPassesFile } from '@/components/labs/review-passes-file'
import { ReviewPassesIdea } from '@/components/labs/review-passes-idea'
import { ReviewPassesLink } from '@/components/labs/review-passes-link'
import { ReviewPassesPass } from '@/components/labs/review-passes-pass'
import { SIZE } from '@/lib/labs/review-passes/constants'
import type { DrawingView } from '@/lib/labs/review-passes/types'

/** The files, the passes at their sides and the problems that came out. */
export const ReviewPassesDrawing = ({
  run,
  height,
  description,
  passes,
  files,
  links,
  badges,
  blind,
}: DrawingView) => (
  <svg
    role='img'
    aria-label={description}
    viewBox={`0 0 ${SIZE.width} ${height}`}
    className='w-full'
  >
    <g key={run}>
      {passes.map((pass) => (
        <ReviewPassesPass key={pass.number} {...pass} />
      ))}
      {files.map((file) => (
        <ReviewPassesFile key={file.name} {...file} />
      ))}
      {links.map(({ key, ...link }) => (
        <ReviewPassesLink key={key} {...link} />
      ))}
      {badges.map(({ key, ...badge }) => (
        <ReviewPassesBadge key={key} {...badge} />
      ))}
      {blind ? <ReviewPassesIdea {...blind} /> : null}
    </g>
  </svg>
)

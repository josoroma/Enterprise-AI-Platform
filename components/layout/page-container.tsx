import type { ReactNode } from 'react'

import { cn } from '@/lib/design/cn'

type PageContainerProps = { className?: string; children: ReactNode }

/**
 * The width and side margins every page shares. The margins grow with the
 * browser's text only as far as a phone has room for them.
 */
export const PageContainer = ({ className, children }: PageContainerProps) => (
  <div
    className={cn(
      'mx-auto w-full max-w-6xl px-[min(1.25rem,6.25vw)] sm:px-[min(2rem,5vw)]',
      className,
    )}
  >
    {children}
  </div>
)

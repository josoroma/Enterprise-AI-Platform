'use client'

import { createParts } from '@ui-sdk/react/primitive'
import type { ReactNode } from 'react'

import { toolbar } from '@/lib/design/toolbar'

type ToolbarProps = {
  'aria-label': string
  /** The value of the current button, where Tab lands. */
  current: string
  children: ReactNode
}

type ToolbarButtonProps = {
  'aria-label': string
  value: string
  children: ReactNode
  onClick: () => void
}

const parts = createParts(toolbar, { root: 'div', button: 'button' })

/** A set of square buttons behind one tab stop, on as many rows as it needs. */
export const Toolbar = (props: ToolbarProps) => (
  <parts.Root className='flex flex-wrap gap-2' {...props} />
)

/** The current one has a thicker border. */
export const ToolbarButton = (props: ToolbarButtonProps) => (
  <parts.Button
    className='grid size-11 cursor-pointer content-center justify-items-center rounded-xl border border-input bg-background text-sm leading-none tabular-nums hover:bg-accent aria-[current]:border-3 aria-[current]:border-foreground aria-[current]:font-bold'
    {...props}
  />
)

import type { NOISES } from '@/lib/labs/diffusion-steps/constants'
import type { DiffusionStepsSpec } from '@/lib/labs/schema'

export type Noise = (typeof NOISES)[number]

export type PictureId = keyof DiffusionStepsSpec['prompts']

/** What goes in: a prompt and a starting noise. They decide the picture. */
export type Pair = { picture: PictureId; noise: Noise }

/** A finished picture, as clean as the reader left it. */
export type Kept = Pair & { steps: number }

export type DiffusionState = Pair & {
  steps: number
  isPlaying: boolean
  /** In the order they were finished. */
  kept: readonly Kept[]
}

/** The cells of one shade, from 0 to 1, as one path. */
export type Ink = { shade: number; path: string }

export type DiffusionStepsProcessProps = {
  inks: Ink[]
  /** The share of the starting noise still in the picture. */
  left: { label: string; display: string; share: number }
  /** Null marks the empty place of a picture still to come. */
  moments: { id: string; label: string; inks: Ink[] | null }[]
  description: string
}

export type DiffusionStepsGalleryProps = {
  title: string
  noises: { id: Noise; label: string }[]
  rows: {
    id: PictureId
    label: string
    places: { id: Noise; inks: Ink[] | null; isCurrent: boolean }[]
  }[]
  description: string
}

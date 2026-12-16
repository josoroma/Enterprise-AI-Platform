import { useEffect, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import type { FigurePlayback } from '@/lib/labs/types'

/** Runs a looping figure only while it is on screen and not paused. */
export const useFigurePlayback = (): FigurePlayback => {
  const [frame, setFrame] = useState<HTMLElement | null>(null)
  const still = useLessMotion()
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!frame) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { threshold: 0.25 },
    )
    observer.observe(frame)
    return () => observer.disconnect()
  }, [frame])

  return {
    attach: setFrame,
    playing: visible && !paused && !still,
    paused,
    still,
    onToggle: () => setPaused((current) => !current),
  }
}

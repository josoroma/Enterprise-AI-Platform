import { useEffect, useRef, useState } from 'react'

import type { OutlineEntry } from '@/lib/lesson/types'
import { currentAnchor } from '@/lib/lesson/utils'

/** Where the reading band ends, as a share of the window's height. */
const BAND_END = 0.3

/**
 * The anchor of the part being read, or null above the first one, and the ref
 * of a list that keeps it in view.
 */
export const useLessonOutline = (entries: OutlineEntry[]) => {
  const nav = useRef<HTMLElement>(null)
  const [current, setCurrent] = useState<string | null>(null)

  useEffect(() => {
    const anchors = entries.map((entry) => entry.anchor)
    const inBand = new Set<string>()
    const update = () => {
      const { scrollHeight, clientHeight } = document.documentElement
      const first = document.getElementById(anchors[0] ?? '')
      const page = {
        atStart:
          first !== null &&
          first.getBoundingClientRect().top > clientHeight * BAND_END,
        // Browsers round the three lengths differently, so a pixel may be left.
        atEnd: scrollY > 0 && scrollY + clientHeight >= scrollHeight - 2,
        followed: location.hash.slice(1),
      }
      setCurrent((previous) => currentAnchor(anchors, inBand, previous, page))
    }
    const observer = new IntersectionObserver(
      (changes) => {
        for (const { target, isIntersecting } of changes)
          if (isIntersecting) inBand.add(target.id)
          else inBand.delete(target.id)
        update()
      },
      // A thin band in the upper part of the window, where people read.
      { rootMargin: `-20% 0px -${(1 - BAND_END) * 100}% 0px` },
    )
    for (const anchor of anchors) {
      const place = document.getElementById(anchor)
      if (place) observer.observe(place)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('hashchange', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
    }
  }, [entries])

  // Moves the list and not the page: scrollIntoView could stop the smooth
  // scroll of a link the reader has just followed.
  useEffect(() => {
    const list = nav.current
    if (!list) return
    const link = list.querySelector('[aria-current=location]')
    if (!link) {
      list.scrollTop = 0
      return
    }
    const box = list.getBoundingClientRect()
    const { top, bottom } = link.getBoundingClientRect()
    if (top < box.top) list.scrollTop += top - box.top
    else if (bottom > box.bottom) list.scrollTop += bottom - box.bottom
  }, [current])

  return { nav, current }
}

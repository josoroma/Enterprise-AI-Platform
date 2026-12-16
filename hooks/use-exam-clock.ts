import { useEffect, useEffectEvent, useRef, useState } from 'react'

import type { Clock } from '@/lib/exam/types'
import { readClock, stopClock, timeMark } from '@/lib/exam/utils'

type ExamClockOptions = {
  /** Seconds used until now, as saved. */
  saved: number
  minutes: number
  /** Runs every second with the seconds used, so it must not save them. */
  onTick: (seconds: number) => void
  /** The page went out of view or closed, or the time ran out. */
  onStop: () => void
  onTimeUp: () => void
}

/**
 * The clock of an exam. It runs while the page is in view: a reader who closes
 * it, changes tabs or locks the phone finds the same time left.
 */
export const useExamClock = ({
  saved,
  minutes,
  onTick,
  onStop,
  onTimeUp,
}: ExamClockOptions) => {
  const limit = minutes * 60
  const [used, setUsed] = useState(saved)
  const clock = useRef<Clock>({ ms: saved * 1000, since: null })
  const isUp = used >= limit

  // Another window may have the same attempt open, and be ahead.
  useEffect(() => {
    clock.current.ms = Math.max(clock.current.ms, saved * 1000)
  }, [saved])

  const read = useEffectEvent((next: typeof readClock) => {
    const before = clock.current.ms / 1000
    clock.current = next(clock.current, Date.now())
    const now = Math.min(clock.current.ms / 1000, limit)
    onTick(now)
    setUsed(now)
    if (before < limit && now >= limit) onTimeUp()
  })
  const stop = useEffectEvent(() => {
    if (clock.current.since === null) return
    read(stopClock)
    onStop()
  })

  useEffect(() => {
    if (isUp) return
    let timer: number | undefined
    const pause = () => {
      window.clearInterval(timer)
      stop()
    }
    const run = () => {
      window.clearInterval(timer)
      if (document.visibilityState === 'hidden') return pause()
      read(readClock)
      timer = window.setInterval(() => read(readClock), 1000)
    }
    run()
    document.addEventListener('visibilitychange', run)
    window.addEventListener('pagehide', pause)
    window.addEventListener('pageshow', run)
    return () => {
      pause()
      document.removeEventListener('visibilitychange', run)
      window.removeEventListener('pagehide', pause)
      window.removeEventListener('pageshow', run)
    }
  }, [isUp])

  return { left: limit - used, isUp, mark: timeMark(limit - used, minutes) }
}

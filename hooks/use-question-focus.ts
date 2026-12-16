import { useEffect, useRef } from 'react'

import { scrollBlock } from '@/lib/questions/utils'

/**
 * Takes keyboard and screen reader focus to what replaced the button just
 * pressed: the result after answering, the question again after a retry.
 */
export const useQuestionFocus = (answered: boolean) => {
  const resultRef = useRef<HTMLElement>(null)
  const promptRef = useRef<HTMLHeadingElement>(null)
  const before = useRef(answered)

  useEffect(() => {
    if (before.current === answered) return
    before.current = answered
    const target = answered ? resultRef.current : promptRef.current
    if (!target) return
    // Left to itself, focusing centers the target, and the first line of a tall
    // result ends up above the top of a phone screen.
    target.focus({ preventScroll: true })
    target.scrollIntoView({
      block: scrollBlock(target.offsetHeight, window.innerHeight),
    })
  }, [answered])

  return { resultRef, promptRef }
}

import { useEffect, useRef, useState } from 'react'

import { scrollBlock } from '@/lib/questions/utils'

/**
 * Takes keyboard and screen reader focus to what replaced the control just
 * pressed: the result after answering, the question again after a retry. A
 * question that was answered when the page opened it moves nothing.
 */
export const useQuestionFocus = (isAnswered: boolean) => {
  const resultRef = useRef<HTMLElement>(null)
  const promptRef = useRef<HTMLHeadingElement>(null)
  const before = useRef(isAnswered)
  const [wasAnswered] = useState(isAnswered)

  useEffect(() => {
    if (before.current === isAnswered) return
    before.current = isAnswered
    const target = isAnswered ? resultRef.current : promptRef.current
    if (!target) return
    // Left to itself, focusing centers the target, and the first line of a tall
    // result ends up above the top of a phone screen.
    target.focus({ preventScroll: true })
    target.scrollIntoView({
      block: scrollBlock(target.offsetHeight, window.innerHeight),
    })
  }, [isAnswered])

  return {
    resultRef,
    promptRef,
    /** The reader has just answered, so the result may arrive with motion. */
    isFresh: isAnswered && !wasAnswered,
  }
}

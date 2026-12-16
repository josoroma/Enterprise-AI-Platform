import type { Actions, Example } from '@/lib/labs/dataset-curator/types'

/** What each kept example teaches after the reader's work. */
export const lessonsFor = (
  examples: readonly Example[],
  actions: Actions,
  topic: string,
): string[] =>
  examples
    .filter((item) => item.topic === topic && actions[item.id] !== 'remove')
    .map((item) =>
      actions[item.id] === 'fix'
        ? (item.fixed?.teaches ?? item.teaches)
        : item.teaches,
    )

/**
 * The simulated model answers a topic the way most of its kept examples do. With
 * none it guesses, and with a tie it hesitates: both come back as undefined.
 */
export const learnedAnswer = (
  examples: readonly Example[],
  actions: Actions,
  topic: string,
): string | undefined => {
  const taught = lessonsFor(examples, actions, topic)
  const votes = [...new Set(taught)]
    .map((answer) => ({
      answer,
      count: taught.filter((item) => item === answer).length,
    }))
    .sort((a, b) => b.count - a.count)
  return votes[0] && votes[0].count !== votes[1]?.count
    ? votes[0].answer
    : undefined
}

/** Problems still in the set. Fixing an example or removing it clears its own. */
export const problemsLeft = (
  examples: readonly Example[],
  actions: Actions,
): string[] =>
  examples
    .filter(
      ({ id, problem, fixed }) =>
        problem !== undefined &&
        actions[id] !== 'remove' &&
        !(actions[id] === 'fix' && fixed),
    )
    .map(({ id }) => id)

/** Keep what has no problem, fix what can be fixed, remove the rest. */
export const bestActions = (examples: readonly Example[]): Actions =>
  Object.fromEntries(
    examples.map(({ id, problem, fixed }) => [
      id,
      problem === undefined ? 'keep' : fixed ? 'fix' : 'remove',
    ]),
  )

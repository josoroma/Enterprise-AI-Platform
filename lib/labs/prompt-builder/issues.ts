import { OFF } from '@/lib/labs/constants'
import {
  everyChoice,
  goodAnswers,
  writeAnswer,
} from '@/lib/labs/prompt-builder/utils'
import { unmet } from '@/lib/labs/rules'
import type { PromptBuilderSpec } from '@/lib/labs/schema'

export const promptBuilderIssues = (spec: PromptBuilderSpec): string[] => {
  const answers = everyChoice(spec).map((choices) =>
    writeAnswer(spec.lines, choices),
  )
  const good = goodAnswers(spec)
  return unmet([
    [
      answers.every((answer) => answer.length > 0),
      'Every combination of pieces gives an answer',
    ],
    [
      good.length > 0 &&
        good.every((choices) =>
          Object.values(choices).some((state) => state !== OFF),
        ),
      'The request alone is not enough, and some combination is',
    ],
    [
      spec.lines.every(({ id, variants }) =>
        variants.every((variant) =>
          answers.some((answer) =>
            answer.some((line) => line.id === id && line.text === variant.text),
          ),
        ),
      ),
      'Every rule wins in some combination, so none is hidden by an earlier one',
    ],
  ])
}

import { useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { formatNumber } from '@/lib/format/utils'
import { fillText, pick } from '@/lib/i18n/utils'
import { CODE_EXPLORER_TEXT, FRAMES } from '@/lib/labs/code-explorer/constants'
import { drawExplorer } from '@/lib/labs/code-explorer/drawing'
import {
  baseName,
  countOf,
  describeContext,
  describeDrawing,
  describeGoal,
  describeOutcome,
  viewResult,
} from '@/lib/labs/code-explorer/texts'
import type {
  Choice,
  CodeExplorerView,
  Tool,
} from '@/lib/labs/code-explorer/types'
import {
  answerCallers,
  callersSeen,
  costOfAll,
  EVERY_FILE,
  isFinished,
  nextStep,
  runTool,
  startExplorer,
  stepAt,
  stepOfKind,
  tokensOf,
} from '@/lib/labs/code-explorer/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabProps } from '@/lib/labs/types'

/** The calls the reader has made and what they put in the context. */
export const useCodeExplorerLab = ({
  spec,
  locale,
}: LabProps<'code-explorer'>): CodeExplorerView => {
  const [state, setState] = useState(() => startExplorer(spec))
  const still = useLessMotion()
  const say = CODE_EXPLORER_TEXT
  const { tool, files, found } = state
  const step = stepAt(spec, state.step)
  const isAnswer = step?.kind === 'calls' && !state.isSolved
  const callers = step?.kind === 'calls' ? callersSeen(state, step).length : 0
  const isDone = isFinished(spec, state)
  const narrow = drawExplorer(spec, state, FRAMES.narrow)

  const choose = (
    id: string,
    label: string,
    more: Partial<Choice> = {},
  ): Choice => ({
    id,
    label,
    isCode: true,
    onPress: () => setState((current) => runTool(spec, current, tool, id)),
    ...more,
  })
  const choicesOf: Record<Tool, () => Choice[]> = {
    glob: () => spec.globs.map(({ text }) => choose(text, text)),
    grep: () => spec.greps.map(({ text }) => choose(text, text)),
    read: () => [
      ...files
        .filter(({ path }) => found.includes(path))
        .map(({ path }) => choose(path, baseName(path))),
      choose(
        EVERY_FILE,
        fillText(pick(say.everyFile, locale), { n: files.length }),
        { isCode: false },
      ),
    ],
    edit: () =>
      (stepOfKind(spec, 'edit')?.edits ?? []).map(({ id, label }) =>
        choose(id, pick(label, locale), { isCode: false }),
      ),
  }

  return {
    task: `${pick(spec.story, locale)} ${pick(say.task, locale)}`,
    steps: {
      ask: step ? pick(step.ask, locale) : '',
      nodes: spec.steps.map(({ id }, at) => ({
        id,
        isDone: at < state.step || (at === state.step && state.isSolved),
        isCurrent: at === state.step,
      })),
      action: isAnswer
        ? {
            label: fillText(pick(say.answer, locale), {
              files: countOf('files', callers, locale),
            }),
            isDisabled: callers === 0,
            onPress: () => setState((current) => answerCallers(spec, current)),
          }
        : {
            label: pick(isDone ? say.finished : LAB_TEXT.forward, locale),
            isDisabled: isDone || !state.isSolved,
            onPress: () => setState((current) => nextStep(spec, current)),
          },
    },
    tools: {
      tool,
      label: pick(say[tool], locale),
      hint:
        tool === 'read' && found.length === 0
          ? pick(say.noPaths, locale)
          : null,
      choices: choicesOf[tool](),
      onToolChange: (next) =>
        setState((current) => ({ ...current, tool: next })),
    },
    scene: {
      narrow,
      wide: drawExplorer(spec, state, FRAMES.wide),
      description: describeDrawing(spec, state, narrow, locale),
      turn: state.spent.length,
      still,
      tokens: fillText(pick(say.context, locale), {
        tokens: formatNumber(tokensOf(state), locale),
      }),
      limit: fillText(pick(say.limit, locale), {
        limit: formatNumber(spec.limit, locale),
      }),
      everything: fillText(pick(say.everything, locale), {
        tokens: formatNumber(costOfAll(spec.files), locale),
      }),
    },
    verdict: describeOutcome(spec, state, locale),
    result: viewResult(spec, state, locale),
    goal: describeGoal(spec, state, locale),
    reading: describeContext(spec, state, locale),
    isAtStart: state.spent.length === 0,
    onRestart: () => setState(startExplorer(spec)),
  }
}

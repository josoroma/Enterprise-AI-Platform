import { useId, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText, pick } from '@/lib/i18n/utils'
import { OFF, STILL_TRANSITION } from '@/lib/labs/constants'
import {
  FRAMES,
  MOVE_TRANSITION,
  PROMPT_TESTS_TEXT,
  TURN_SECONDS,
} from '@/lib/labs/prompt-tests/constants'
import { drawSheet, listColumns } from '@/lib/labs/prompt-tests/drawing'
import {
  describeDrawing,
  describeGoal,
  describeState,
  describeVersion,
  viewCase,
  viewChange,
  viewPrompt,
} from '@/lib/labs/prompt-tests/texts'
import type { PromptTestsView } from '@/lib/labs/prompt-tests/types'
import {
  canPublish,
  changeDraft,
  goToVersion,
  isWaiting,
  nextVersion,
  publishDraft,
  publishedRuns,
  runCases,
  startTests,
  toggleCase,
} from '@/lib/labs/prompt-tests/utils'
import type { LabProps } from '@/lib/labs/types'

/** The draft of a prompt, every run of its cases and the version in use. */
export const usePromptTestsLab = ({
  spec,
  locale,
}: LabProps<'prompt-tests'>): PromptTestsView => {
  const [state, setState] = useState(() => startTests(spec))
  const still = useLessMotion()
  const id = useId()
  const columns = listColumns(spec, state, locale)
  const nameVersion = (n: number) =>
    fillText(pick(PROMPT_TESTS_TEXT.version, locale), { n })

  return {
    id,
    board: {
      narrow: drawSheet(spec, columns, FRAMES.narrow),
      wide: drawSheet(spec, columns, FRAMES.wide),
      cases: spec.cases.flatMap(({ id }, index) => {
        const item = viewCase(spec, state, index, locale)
        return item
          ? [
              {
                ...item,
                onToggle: () => setState((current) => toggleCase(current, id)),
              },
            ]
          : []
      }),
      description: describeDrawing(columns, locale),
      hasVersions: spec.versions !== undefined,
      isWaiting: isWaiting(state),
      hasMoved: state.did !== 'start',
      transitions: {
        move: still ? STILL_TRANSITION : MOVE_TRANSITION,
        turn: (row) =>
          still
            ? STILL_TRANSITION
            : {
                duration: TURN_SECONDS.length,
                delay: row * TURN_SECONDS.each,
                ease: 'easeOut',
              },
      },
    },
    actions: {
      versions: spec.versions
        ? {
            live: String(state.live),
            options: publishedRuns(state).flatMap(({ version }) =>
              version === null
                ? []
                : [{ value: String(version), label: nameVersion(version) }],
            ),
            note: describeVersion(spec, state, locale),
            publish: fillText(pick(PROMPT_TESTS_TEXT.publish, locale), {
              n: nextVersion(state),
            }),
            canPublish: canPublish(state),
            onLiveChange: (version) =>
              setState((current) =>
                goToVersion(spec, current, Number(version)),
              ),
            onPublish: () => setState(publishDraft),
          }
        : null,
      canRun: isWaiting(state),
      onRun: () => setState((current) => runCases(spec, current)),
    },
    changes: spec.changes.map((change) => ({
      ...viewChange(change, state.draft[change.id] ?? OFF, locale),
      onValueChange: (option) =>
        setState((current) => changeDraft(current, change.id, option)),
    })),
    prompt: viewPrompt(spec, state, locale),
    goal: describeGoal(spec, state, locale),
    reading: describeState(spec, state, locale),
    isAtStart: state.did === 'start',
    onRestart: () => setState(startTests(spec)),
  }
}

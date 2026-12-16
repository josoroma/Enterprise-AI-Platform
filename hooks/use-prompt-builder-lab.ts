import { useEffect, useMemo, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { pick } from '@/lib/i18n/utils'
import { OFF, STILL_TRANSITION } from '@/lib/labs/constants'
import {
  FRAMES,
  GLOW_TRANSITION,
  MOVE_TRANSITION,
  PROMPT_BUILDER_TEXT,
} from '@/lib/labs/prompt-builder/constants'
import type {
  Place,
  Places,
  PromptBuilderView,
} from '@/lib/labs/prompt-builder/types'
import {
  askAgain,
  choosePiece,
  countTokens,
  describeGoal,
  describeNoAnswer,
  describePrompt,
  describeWindow,
  drawThreads,
  drawWindow,
  formatTokens,
  leastTokens,
  listParts,
  longestRequest,
  readText,
  startPrompt,
  takenAway,
  titleNeeds,
  togglePiece,
  viewAnswer,
  viewNeeds,
} from '@/lib/labs/prompt-builder/utils'
import type { LabProps } from '@/lib/labs/types'

/** The pieces that go with the request, what comes back and why. */
export const usePromptBuilderLab = ({
  spec,
  locale,
}: LabProps<'prompt-builder'>): PromptBuilderView => {
  const [state, setState] = useState(() => startPrompt(spec))
  const [plane, setPlane] = useState<HTMLElement | null>(null)
  const [places, setPlaces] = useState<Places | null>(null)
  const still = useLessMotion()
  const least = useMemo(() => leastTokens(spec), [spec])
  const { now } = state

  // The text decides how tall each row is, so the page says where they are. A
  // new observer reports once before the next paint, and then on every resize.
  useEffect(() => {
    if (!plane) return
    const rows = [...plane.querySelectorAll<HTMLElement>('[data-port]')]
    const watcher = new ResizeObserver(() => {
      const { left, top, width, height } = plane.getBoundingClientRect()
      const placed = (kind: string): Record<string, Place> =>
        Object.fromEntries(
          rows
            .filter(({ dataset }) => dataset.port === kind)
            .map((port) => {
              const box = port.getBoundingClientRect()
              return [
                port.dataset.id,
                {
                  x: box.left - left,
                  y: box.top - top + box.height / 2,
                  width: box.width,
                },
              ]
            }),
        )
      setPlaces({
        width,
        height,
        pieces: placed('piece'),
        lines: placed('line'),
      })
    })
    watcher.observe(plane)
    for (const port of rows)
      if (port.parentElement) watcher.observe(port.parentElement)
    return () => watcher.disconnect()
  }, [plane, now])

  const parts = listParts(spec, now.choices, locale)
  const [request, ...pieces] = parts
  const lines = viewAnswer(spec, state, locale)
  const needs = viewNeeds(spec, state, locale)
  const longest = longestRequest(spec)

  return {
    window: spec.window
      ? {
          ...describeWindow(spec.window, parts, locale),
          narrow: drawWindow(spec.window, parts, longest, FRAMES.narrow),
          wide: drawWindow(spec.window, parts, longest, FRAMES.wide),
        }
      : null,
    request: {
      letter: request?.letter ?? '',
      label: pick(spec.request.label, locale),
      text: readText(spec.request.text, locale),
      size: formatTokens(spec.request.tokens, locale),
    },
    total: formatTokens(
      countTokens(spec.request.tokens, spec.pieces, now.choices),
      locale,
    ),
    pieces: spec.pieces.map(({ id, label, versions }, index) => {
      const choice = now.choices[id] ?? OFF
      const kept = versions.find((version) => version.id === state.kept[id])
      return {
        id,
        letter: pieces[index]?.letter ?? '',
        label: pick(label, locale),
        size: formatTokens(kept?.tokens ?? 0, locale),
        isOn: choice !== OFF,
        versions: versions.map((version) => ({
          id: version.id,
          label: pick(version.label, locale),
          text: readText(version.text, locale),
          tokens: formatTokens(version.tokens, locale),
        })),
        version: choice === OFF ? '' : choice,
        onToggle: (isOn: boolean) =>
          setState((current) => togglePiece(spec, current, id, isOn)),
        onVersionChange: (version: string) =>
          setState((current) => choosePiece(spec, current, id, version)),
      }
    }),
    lines,
    gone: takenAway(spec, state, locale).map(({ text }) => text),
    noAnswer: describeNoAnswer(spec, state, locale),
    threads: drawThreads(lines, spec.pieces, places),
    attachPlane: setPlane,
    places,
    needs: { title: titleNeeds(needs, locale), items: needs },
    goal: {
      reached: state.met !== null,
      text: describeGoal(spec, state, least, locale),
    },
    reading: describePrompt(spec, state, locale),
    simulated: [
      PROMPT_BUILDER_TEXT.simulated,
      ...(spec.window ? [PROMPT_BUILDER_TEXT.simulatedWindow] : []),
    ]
      .map((text) => pick(text, locale))
      .join(' '),
    transition: still ? STILL_TRANSITION : MOVE_TRANSITION,
    glow: still ? STILL_TRANSITION : GLOW_TRANSITION,
    isAtStart: state.before === null,
    onAskAgain: () => setState(askAgain),
    onRestart: () => setState(startPrompt(spec)),
  }
}

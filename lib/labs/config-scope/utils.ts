import { matchesGlob } from '@/lib/labs/config-scope/glob'
import type { ConfigScopeSpec } from '@/lib/labs/config-scope/schema'
import type {
  Arrival,
  ScopeCard,
  ScopePlace,
  ScopeSession,
  ScopeState,
  Spot,
} from '@/lib/labs/config-scope/types'

export const placeOf = (
  { places }: ConfigScopeSpec,
  { place }: Spot,
): ScopePlace | undefined => places.find(({ id }) => id === place)

/** Whether git takes what is written there to everybody. */
export const isShared = ({ scope }: ScopePlace): boolean =>
  scope === 'project' || scope === 'rules' || scope === 'folder'

/** Whether a rule can have `paths` here, besides a name of its own. */
export const hasPatterns = ({ cards }: ConfigScopeSpec): boolean =>
  cards.some(({ patterns }) => patterns !== undefined)

/** `map/CLAUDE.md` is read with the files of `map/` and the folders in it. */
const isInFolderOf = (path: string, file: string): boolean =>
  file.startsWith(path.slice(0, path.lastIndexOf('/') + 1))

/** Whether Claude Code would load the card in that session. */
export const reaches = (
  { scope, path }: ScopePlace,
  { glob }: Spot,
  { secret }: ScopeCard,
  { isOwner, isElsewhere, file }: ScopeSession,
): boolean => {
  if (scope === 'user') return isOwner === true
  if (isElsewhere) return false
  if (scope === 'project') return true
  // A variable holds a value, so nothing looks for instructions in it.
  if (scope === 'machine') return secret !== undefined
  if (scope === 'folder') return file !== undefined && isInFolderOf(path, file)
  return glob === null || (file !== undefined && matchesGlob(glob, file))
}

/** What becomes of a card in one session, when it is written in that spot. */
export const arrivalOf = (
  spec: ConfigScopeSpec,
  card: ScopeCard,
  spot: Spot,
  session: ScopeSession,
): Arrival => {
  const place = placeOf(spec, spot)
  const isNeeded = card.needs.includes(session.id)
  if (!place || !reaches(place, spot, card, session))
    return isNeeded ? 'missing' : 'none'
  if (card.secret && isShared(place)) return 'leaked'
  return isNeeded ? 'right' : 'extra'
}

/** Whether the card gets to every session that needs it, and to no other. */
export const isWellPlaced = (
  spec: ConfigScopeSpec,
  card: ScopeCard,
  spot: Spot,
): boolean =>
  spec.sessions.every((session) =>
    ['right', 'none'].includes(arrivalOf(spec, card, spot, session)),
  )

/** Every place a card can be in and, as a rule, with every pattern. */
export const spotsOf = (
  { places }: ConfigScopeSpec,
  { patterns = [] }: ScopeCard,
): Spot[] =>
  places.flatMap(({ id, scope }) => [
    { place: id, glob: null },
    ...(scope === 'rules'
      ? patterns.map(({ glob }) => ({ place: id, glob }))
      : []),
  ])

export const spotOf = ({ spots }: ScopeState, card: ScopeCard): Spot =>
  spots[card.id] ?? { place: card.start, glob: null }

export const isSolved = (spec: ConfigScopeSpec, state: ScopeState): boolean =>
  spec.cards.every((card) => isWellPlaced(spec, card, spotOf(state, card)))

export const startScope = ({ cards }: ConfigScopeSpec): ScopeState => ({
  card: cards[0]?.id ?? '',
  spots: Object.fromEntries(
    cards.map(({ id, start }) => [id, { place: start, glob: null }]),
  ),
  moves: 0,
  moved: null,
  met: false,
  did: 'start',
})

export const pickCard = (state: ScopeState, card: string): ScopeState => ({
  ...state,
  card,
  did: 'pick',
})

const write = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  spot: Spot,
): ScopeState => {
  const next: ScopeState = {
    ...state,
    spots: { ...state.spots, [state.card]: spot },
    moves: state.moves + 1,
    moved: state.card,
    did: 'move',
  }
  return { ...next, met: state.met || isSolved(spec, next) }
}

/**
 * Writes the chosen card in another place. A rule starts without `paths`.
 * Pressing the place it is in moves nothing, but the reading still says why.
 */
export const moveCard = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  place: string,
): ScopeState =>
  state.spots[state.card]?.place === place
    ? { ...state, did: 'pick' }
    : write(spec, state, { place, glob: null })

/** Gives the chosen card other `paths`, or none. */
export const changeGlob = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  glob: string | null,
): ScopeState => {
  const spot = state.spots[state.card]
  return !spot || spot.glob === glob
    ? state
    : write(spec, state, { ...spot, glob })
}

/** The instructions a session carries, card by card. Zero without tokens. */
export const tokensIn = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  session: ScopeSession,
): number =>
  spec.cards.reduce((sum, card) => {
    const arrival = arrivalOf(spec, card, spotOf(state, card), session)
    const isThere = arrival !== 'missing' && arrival !== 'none'
    return sum + (isThere ? (card.tokens ?? 0) : 0)
  }, 0)

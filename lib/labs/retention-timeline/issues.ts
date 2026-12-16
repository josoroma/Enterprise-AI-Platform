import type { Plan } from '@/lib/labs/retention-timeline/types'
import {
  dateKey,
  isInOrder,
  isOffered,
  meets,
  startRetention,
} from '@/lib/labs/retention-timeline/utils'
import { unmet } from '@/lib/labs/rules'
import type { RetentionTimelineSpec } from '@/lib/labs/schema'

/** Every plan the reader can set, with the record on. */
export const everyPlan = ({
  tracks,
  places,
  routes,
}: RetentionTimelineSpec): Plan[] => {
  const days = tracks.reduce<Plan['days'][]>(
    (rows, { id, archive, delete: end }) =>
      rows.flatMap((row) =>
        (archive?.stops ?? [undefined]).flatMap((moved) =>
          end.stops
            .filter((gone) =>
              isInOrder({
                ...(moved === undefined ? {} : { archive: moved }),
                delete: gone,
              }),
            )
            .map((gone) => ({
              ...row,
              ...(moved === undefined
                ? {}
                : { [dateKey(id, 'archive')]: moved }),
              [dateKey(id, 'delete')]: gone,
            })),
        ),
      ),
    [{}],
  )
  const spots = places.flatMap((place) =>
    routes
      .filter((route) => isOffered(route, place))
      .map((route) => ({ place: place.id, route: route.id })),
  )
  return days.flatMap((each) =>
    spots.map((spot) => ({ days: each, isRecording: true, ...spot })),
  )
}

export const retentionTimelineIssues = (
  spec: RetentionTimelineSpec,
): string[] => {
  const { tracks, places, routes, rules } = spec
  const isDone = (plan: Plan) =>
    rules.every(({ test }) => meets(test, plan, places, routes))
  return unmet([
    [
      !isDone(startRetention(spec).plan),
      'The rules are not all met when the lab opens',
    ],
    [everyPlan(spec).some(isDone), 'Some plan meets every rule'],
    [
      tracks.every(({ archive, delete: end }) =>
        isInOrder({
          ...(archive ? { archive: archive.start } : {}),
          delete: end.start,
        }),
      ),
      'The lab opens with deletion after the archive',
    ],
  ])
}

import type { CSSProperties } from 'react'

import { RequestPathLog } from '@/components/labs/request-path-log'
import { RequestPathMap } from '@/components/labs/request-path-map'
import { RequestPathRow } from '@/components/labs/request-path-row'
import { RequestPathStation } from '@/components/labs/request-path-station'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import { MOVE, ROAD, WIDE } from '@/lib/labs/request-path/constants'
import type { PathDrawing } from '@/lib/labs/request-path/types'
import {
  laneOnPhone,
  measureRoad,
  placeStation,
} from '@/lib/labs/request-path/utils'

type RequestPathDrawingProps = {
  drawing: PathDrawing
  isStill: boolean
  /** Someone near the path whom no request reaches. */
  aside: { name: string; note: string } | undefined
  onOptionChange: (station: string, option: string) => void
  onRecordingChange: (isRecording: boolean) => void
}

/**
 * On a phone the road goes down the page with each station's control beside it.
 * A wide lab draws the road across and puts the controls under it. CSS picks the
 * layout, so the static page is right before any script runs.
 */
export const RequestPathDrawing = ({
  drawing,
  isStill,
  aside,
  onOptionChange,
  onRecordingChange,
}: RequestPathDrawingProps) => {
  const { stations, tokens, notebook, description } = drawing
  const transition = isStill ? STILL_TRANSITION : MOVE
  const road = measureRoad(tokens.length, laneOnPhone(tokens.length))
  const model = stations.findIndex(({ kind }) => kind === 'model')
  const style = {
    '--road': `${ROAD.before + road + ROAD.after}px`,
    '--model': `${(placeStation(model, stations.length) / WIDE.width) * 100}%`,
  } as CSSProperties
  return (
    <div className='@container'>
      <div style={style} className='grid grid-cols-[minmax(0,1fr)] gap-5'>
        <RequestPathMap
          drawing={drawing}
          transition={transition}
          className='hidden @[37.5rem]:block'
        />
        <div className='relative @[37.5rem]:flex @[37.5rem]:flex-wrap @[37.5rem]:items-end @[37.5rem]:gap-x-7 @[37.5rem]:gap-y-5'>
          <svg
            role='img'
            aria-label={description}
            style={{ left: ROAD.before, width: road }}
            className='absolute top-0 h-full overflow-visible @[37.5rem]:hidden'
          >
            <rect
              width='100%'
              height='100%'
              rx={ROAD.corner}
              className='fill-secondary stroke-foreground/25'
            />
          </svg>
          {stations.map((station, index) => (
            <RequestPathStation
              key={station.id}
              station={station}
              road={
                <RequestPathRow
                  drawing={drawing}
                  index={index}
                  transition={transition}
                />
              }
              onValueChange={(option) => onOptionChange(station.id, option)}
            >
              {station.kind === 'model' && notebook ? (
                <RequestPathLog
                  notebook={notebook}
                  requests={tokens.length}
                  onRecordingChange={onRecordingChange}
                />
              ) : null}
            </RequestPathStation>
          ))}
        </div>
        {aside ? (
          <p className='ml-(--road) w-fit rounded-2xl border border-dashed border-foreground/50 px-4 py-3 text-sm leading-snug @[37.5rem]:relative @[37.5rem]:left-(--model) @[37.5rem]:order-first @[37.5rem]:ml-0 @[37.5rem]:max-w-xs @[37.5rem]:-translate-x-1/2'>
            <span className='block font-medium'>{aside.name}</span>
            <span className='text-muted-foreground'>{aside.note}</span>
          </p>
        ) : null}
      </div>
    </div>
  )
}

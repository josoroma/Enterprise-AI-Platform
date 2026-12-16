import { cn } from '@/lib/design/cn'

type DatasetCuratorPlaceProps = {
  place: string
  topic: string
  /** Only holds the room that another example needs. */
  isHidden?: boolean
}

/** Which example is open, and its topic. */
export const DatasetCuratorPlace = ({
  place,
  topic,
  isHidden = false,
}: DatasetCuratorPlaceProps) => (
  <p
    aria-hidden={isHidden || undefined}
    className={cn('leading-snug [grid-area:1/1]', isHidden && 'invisible')}
  >
    <span className='block font-semibold'>{place}</span>
    <span className='block text-[0.8125rem] text-muted-foreground'>
      {topic}
    </span>
  </p>
)

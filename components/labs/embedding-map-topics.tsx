import { EmbeddingMapBadge } from '@/components/labs/embedding-map-badge'
import type { MapTopicView } from '@/lib/labs/embedding-map/types'

type EmbeddingMapTopicsProps = {
  title: string
  measure: string
  topics: MapTopicView[]
}

export const EmbeddingMapTopics = ({
  title,
  measure,
  topics,
}: EmbeddingMapTopicsProps) => (
  <details>
    <summary className='w-fit cursor-pointer py-2.5 font-medium text-signal'>
      {title}
    </summary>
    <div className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 pt-3 @xl:grid-cols-2'>
      {topics.map(({ id, name, articles }) => (
        <div key={id}>
          <div className='flex flex-wrap items-baseline justify-between gap-x-4 border-b pb-2 text-sm'>
            <h4 className='font-medium'>{name}</h4>
            <span className='text-muted-foreground'>{measure}</span>
          </div>
          <ul>
            {articles.map(({ number, title: article, measure: value, lit }) => (
              <li
                key={number}
                className='flex items-center gap-3 py-1.5 leading-snug'
              >
                <EmbeddingMapBadge number={number} lit={lit} />
                <span className='text-pretty wrap-anywhere'>{article}</span>
                <span className='ml-auto pl-2 text-right font-mono text-sm tabular-nums'>
                  {value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </details>
)

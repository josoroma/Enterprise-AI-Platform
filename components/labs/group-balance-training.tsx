import { GroupBalanceStrip } from '@/components/labs/group-balance-strip'
import { GroupBalanceSwatch } from '@/components/labs/group-balance-swatch'

type GroupBalanceTrainingProps = {
  title: string
  /** How many people one figure is. */
  note: string
  share: number
  names: { many: string; few: string }
  counts: { many: string; few: string }
  picture: string
}

/** Who the model learns from. */
export const GroupBalanceTraining = ({
  title,
  note,
  share,
  names,
  counts,
  picture,
}: GroupBalanceTrainingProps) => (
  <div className='grid gap-2'>
    <p className='text-sm font-medium'>
      {title}{' '}
      <span className='inline-block font-normal text-muted-foreground'>
        {note}
      </span>
    </p>
    <div role='img' aria-label={picture}>
      <GroupBalanceStrip
        share={share}
        size='narrow'
        className='@xl/lab:hidden'
      />
      <GroupBalanceStrip
        share={share}
        size='wide'
        className='hidden @xl/lab:block'
      />
    </div>
    <dl className='flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm'>
      {(['many', 'few'] as const).map((group) => (
        <div key={group} className='flex items-center gap-1.5'>
          <GroupBalanceSwatch kind={group} />
          <dt>{names[group]}</dt>
          <dd className='font-semibold tabular-nums'>{counts[group]}</dd>
        </div>
      ))}
    </dl>
  </div>
)

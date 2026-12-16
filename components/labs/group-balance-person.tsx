import { cn } from '@/lib/design/cn'
import { MISSED_PATH, PERSON_PATH } from '@/lib/labs/group-balance/constants'

type GroupBalancePersonProps = {
  kind: 'many' | 'few' | 'right' | 'wrong'
  className?: string
}

/** One person, inside a drawing. The color of a group is never the color of an answer. */
export const GroupBalancePerson = ({
  kind,
  className,
}: GroupBalancePersonProps) => (
  <path
    d={kind === 'wrong' ? MISSED_PATH : PERSON_PATH}
    strokeLinecap='round'
    className={cn(
      'transition-[opacity,fill] duration-300',
      {
        many: 'fill-foreground/45',
        few: 'fill-foreground',
        right: 'fill-signal',
        wrong: 'fill-none stroke-destructive stroke-[1.2]',
      }[kind],
      className,
    )}
  />
)

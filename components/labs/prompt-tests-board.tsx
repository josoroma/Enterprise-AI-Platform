import { PromptTestsBench } from '@/components/labs/prompt-tests-bench'
import { PromptTestsCase } from '@/components/labs/prompt-tests-case'
import { PromptTestsHead } from '@/components/labs/prompt-tests-head'
import { PromptTestsRow } from '@/components/labs/prompt-tests-row'
import { PromptTestsScores } from '@/components/labs/prompt-tests-scores'
import { PromptTestsSizes } from '@/components/labs/prompt-tests-sizes'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { PROMPT_TESTS_TEXT } from '@/lib/labs/prompt-tests/constants'
import type { PromptTestsView } from '@/lib/labs/prompt-tests/types'

type PromptTestsBoardProps = {
  locale: Locale
  id: string
  board: PromptTestsView['board']
}

/** Cases in rows and runs in columns, with what each prompt cost at the foot. */
export const PromptTestsBoard = ({
  locale,
  id,
  board,
}: PromptTestsBoardProps) => {
  const { narrow, wide, cases, isWaiting, hasMoved, hasVersions } = board
  const { transitions } = board
  const { move } = transitions
  const shared = { hasMoved, transition: move }
  const name = 'block pr-2 text-[0.8125rem] leading-tight @[38rem]:text-sm'
  return (
    <div>
      <div role='img' aria-label={board.description}>
        <PromptTestsRow
          name={
            <span className={`${name} pt-1.5`}>
              {pick(PROMPT_TESTS_TEXT[hasVersions ? 'uses' : 'runs'], locale)}
            </span>
          }
          narrow={<PromptTestsHead sheet={narrow} {...shared} />}
          wide={<PromptTestsHead sheet={wide} {...shared} />}
        />
      </div>
      <div className='relative'>
        <PromptTestsBench
          sheet={narrow}
          isWaiting={isWaiting}
          transition={move}
          className='@[18rem]:block @[38rem]:hidden'
        />
        <PromptTestsBench
          sheet={wide}
          isWaiting={isWaiting}
          transition={move}
          className='@[38rem]:block'
        />
        <ol className='relative grid grid-cols-[minmax(0,1fr)] gap-2 py-1'>
          {cases.map((item, row) => (
            <PromptTestsCase
              key={item.id}
              locale={locale}
              id={`${id}-${item.id}`}
              item={item}
              row={row}
              board={board}
            />
          ))}
        </ol>
        <div
          aria-hidden
          className='relative border-t border-foreground/15 pt-1 pb-1.5'
        >
          <PromptTestsRow
            className='items-center'
            name={
              <span className={name}>
                {pick(PROMPT_TESTS_TEXT.passing, locale)}
              </span>
            }
            narrow={
              <PromptTestsScores
                sheet={narrow}
                hasMoved={hasMoved}
                transitions={transitions}
              />
            }
            wide={
              <PromptTestsScores
                sheet={wide}
                hasMoved={hasMoved}
                transitions={transitions}
              />
            }
          />
          <PromptTestsRow
            className='items-end'
            name={
              <span className={name}>
                {pick(
                  PROMPT_TESTS_TEXT[hasVersions ? 'sizeVersions' : 'size'],
                  locale,
                )}
              </span>
            }
            narrow={<PromptTestsSizes sheet={narrow} {...shared} />}
            wide={<PromptTestsSizes sheet={wide} {...shared} />}
          />
        </div>
      </div>
    </div>
  )
}

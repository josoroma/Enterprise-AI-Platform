import { motion } from 'motion/react'

import { RagPathPage } from '@/components/labs/rag-path-page'
import { RagPathPill } from '@/components/labs/rag-path-pill'
import { RagPathRow } from '@/components/labs/rag-path-row'
import { RagPathStrip } from '@/components/labs/rag-path-strip'
import { RagPathThread } from '@/components/labs/rag-path-thread'
import { RagPathTopics } from '@/components/labs/rag-path-topics'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import {
  LINE,
  PILL,
  RAG_PATH_TEXT,
  STEP,
  TEXT,
} from '@/lib/labs/rag-path/constants'
import type { Motions, Picture } from '@/lib/labs/rag-path/types'

type RagPathPictureProps = {
  picture: Picture
  step: number
  locale: Locale
  motions: Motions
  className?: string
}

export const RagPathPicture = ({
  picture: {
    frame,
    height,
    pages,
    strips,
    lines,
    question,
    rows,
    chosen,
    more,
    prompt,
    links,
    threads,
  },
  step,
  locale,
  motions: { move, fade, draw },
  className,
}: RagPathPictureProps) => {
  const isWide = frame.prompt.flow === 'down'
  const isRanked = step >= STEP.ranking
  const isSent = step >= STEP.prompt
  const { ranking } = frame
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('w-full', className)}
    >
      {isWide ? (
        <g fontSize={13} className='fill-foreground font-medium'>
          <text y={12}>{pick(RAG_PATH_TEXT.documents, locale)}</text>
          <text x={ranking.x + ranking.topics.x} y={12}>
            {pick(RAG_PATH_TEXT.topics, locale)}
          </text>
        </g>
      ) : null}
      {pages.map((page) => (
        <RagPathPage key={page.id} page={page} transition={move} />
      ))}

      <motion.rect
        initial={false}
        animate={{ ...chosen, opacity: isSent ? 1 : 0 }}
        transition={move}
        rx={7}
        className='fill-signal/12 stroke-signal'
      />
      <text
        x={ranking.x + ranking.bar.x}
        y={isWide ? 12 : question.from.y + PILL.height / 2 + TEXT.drop}
        fontSize={isWide ? 13 : TEXT.size}
        className='fill-foreground font-medium'
      >
        {pick(RAG_PATH_TEXT.similarity, locale)}
      </text>
      <text
        x={question.from.x + PILL.width / 2}
        y={question.from.y + PILL.height / 2 + TEXT.drop}
        textAnchor='middle'
        fontSize={TEXT.size}
        className='fill-foreground font-medium'
      >
        {isSent ? pick(RAG_PATH_TEXT.question, locale) : null}
      </text>
      <RagPathTopics
        topics={question.topics}
        baseline={question.baseline}
        isShown={step >= STEP.numbers}
      />
      {rows.map((row, rank) => (
        <RagPathRow
          key={rank}
          row={row}
          ranking={ranking}
          isShown={isRanked}
          transition={move}
        />
      ))}
      {more && isRanked ? (
        <text
          x={more.x}
          y={more.y}
          textAnchor='middle'
          fontSize={TEXT.size}
          className='fill-muted-foreground'
        >
          {more.text}
        </text>
      ) : null}

      <rect
        {...prompt.box}
        rx={10}
        className={cn(
          'fill-none transition-colors duration-300',
          isSent
            ? 'stroke-signal'
            : 'stroke-foreground/50 [stroke-dasharray:4_3]',
        )}
      />
      <text
        x={prompt.heading.x}
        y={prompt.heading.y}
        fontSize={isWide ? 13 : TEXT.size}
        className='fill-foreground font-medium'
      >
        {prompt.heading.text}
      </text>
      {isSent ? (
        <text
          x={prompt.size.x}
          y={prompt.size.y}
          textAnchor='end'
          fontSize={TEXT.size}
          className='fill-foreground'
        >
          {prompt.size.text}
        </text>
      ) : null}
      {prompt.seats.map((seat, rank) => (
        <motion.rect
          key={rank}
          initial={false}
          animate={seat}
          transition={move}
          rx={4}
          className='fill-none stroke-foreground/40 [stroke-dasharray:3_3]'
        />
      ))}
      {links.map((link) => (
        <RagPathThread key={link.key} thread={link} transition={draw} />
      ))}
      {threads.map((thread) => (
        <RagPathThread key={thread.key} thread={thread} transition={draw} />
      ))}

      {strips.map((strip) => (
        <RagPathStrip key={strip.key} strip={strip} transition={move} />
      ))}
      {lines.map(({ key, x, y, width, isShown, isUsed }) => (
        <motion.rect
          key={key}
          initial={false}
          animate={{ x, y, width, opacity: isShown ? 1 : 0 }}
          transition={{ ...move, opacity: isShown ? move : fade }}
          height={LINE.thickness}
          rx={LINE.thickness / 2}
          className={cn(
            'transition-colors duration-300',
            isUsed ? 'fill-signal' : 'fill-foreground/50',
          )}
        />
      ))}
      <RagPathPill
        box={question.at}
        label={pick(RAG_PATH_TEXT.question, locale)}
        transition={move}
      />
    </svg>
  )
}

import { motion, type Transition } from 'motion/react'

import { CurveFitterMarks } from '@/components/labs/curve-fitter-marks'
import { CurveFitterMisses } from '@/components/labs/curve-fitter-misses'
import { cn } from '@/lib/design/cn'
import type { PlotDrawing } from '@/lib/labs/curve-fitter/types'

type CurveFitterPlotPictureProps = {
  drawing: PlotDrawing
  xLabel: string
  yLabel: string
  transition: Transition
  arrival: Transition
  className?: string
}

export const CurveFitterPlotPicture = ({
  drawing: { frame, xTicks, yTicks, curve, known, fresh },
  xLabel,
  yLabel,
  transition,
  arrival,
  className,
}: CurveFitterPlotPictureProps) => {
  const { width, height, fontSize, box } = frame
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      fontSize={fontSize}
      className={cn('w-full', className)}
    >
      <text y={fontSize} className='fill-foreground'>
        {yLabel}
      </text>
      <text
        x={box.left + box.width / 2}
        y={height - 4}
        textAnchor='middle'
        className='fill-foreground'
      >
        {xLabel}
      </text>
      <g transform={`translate(${box.left} ${box.top})`}>
        {yTicks.map(({ at, label }) => (
          <g key={label} transform={`translate(0 ${at})`}>
            <line x2={box.width} className='stroke-foreground/12' />
            <text
              x={-6}
              y={fontSize * 0.35}
              textAnchor='end'
              className='fill-muted-foreground tabular-nums'
            >
              {label}
            </text>
          </g>
        ))}
        {xTicks.map(({ at, label }) => (
          <g key={label} transform={`translate(${at} ${box.height})`}>
            <line y2={4} className='stroke-foreground/50' />
            <text
              y={5 + fontSize}
              textAnchor='middle'
              className='fill-muted-foreground tabular-nums'
            >
              {label}
            </text>
          </g>
        ))}
        <line
          x2={box.width}
          transform={`translate(0 ${box.height})`}
          className='stroke-foreground/50'
        />
        {/* This inner drawing cuts the curve where it leaves the box. */}
        <svg width={box.width} height={box.height} className='overflow-hidden'>
          <CurveFitterMisses
            kind='known'
            marks={known}
            frame={frame}
            transition={transition}
            arrival={arrival}
          />
          <CurveFitterMisses
            kind='fresh'
            marks={fresh}
            frame={frame}
            transition={transition}
            arrival={arrival}
          />
          <motion.path
            initial={false}
            animate={{ d: curve }}
            transition={transition}
            strokeLinejoin='round'
            className='fill-none stroke-signal stroke-[3.5]'
          />
        </svg>
        <CurveFitterMarks
          kind='known'
          marks={known}
          frame={frame}
          arrival={arrival}
        />
        <CurveFitterMarks
          kind='fresh'
          marks={fresh}
          frame={frame}
          arrival={arrival}
        />
      </g>
    </svg>
  )
}

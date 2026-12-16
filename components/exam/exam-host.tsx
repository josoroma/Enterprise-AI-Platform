'use client'

import dynamic from 'next/dynamic'

import type { ExamProps } from '@/lib/exam/types'

const Exam = dynamic(() =>
  import('@/components/exam/exam').then((file) => file.Exam),
)

/**
 * The exam shares its route with the modules of a course, and a route sends
 * the same scripts to all its pages. This keeps the exam's out of the others.
 */
export const ExamHost = (props: ExamProps) => <Exam {...props} />

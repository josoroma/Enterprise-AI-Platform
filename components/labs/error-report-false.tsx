import type { MarkView } from '@/lib/labs/error-report/types'

type ErrorReportFalseProps = { mark: MarkView }

/** What a field says did not happen, in words next to what it says. */
export const ErrorReportFalse = ({ mark }: ErrorReportFalseProps) =>
  mark?.isTrue === false ? (
    <span className='text-sm font-medium text-destructive'>{mark.text}</span>
  ) : null

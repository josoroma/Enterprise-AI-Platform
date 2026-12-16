import type { ModelPickerSpec } from '@/lib/labs/schema'

export type Candidate = ModelPickerSpec['candidates'][number]

export type Job = ModelPickerSpec['jobs'][number]

export type Needs = Job['needs']

export type Load = Job['load']

export type Measure = ModelPickerSpec['measure']

/** A job of one single request is not a month of work. */
export type Pace = 'month' | 'once'

/** A need with a number of its own in the job: the reader turns it on or off. */
export type Limit = 'context' | 'seconds'

/** What the reader can turn on. The quality is a slider. */
export type Switchable = { kind: 'feature'; feature: string } | { kind: Limit }

/** What leaves a candidate out. */
export type Reason = Switchable | { kind: 'quality' }

/** What the reader did with one job. */
export type JobState = {
  features: string[]
  limits: Limit[]
  quality: number
  isCached: boolean
  choice: string | null
  /** The choice on screen was given as the answer. */
  isAnswered: boolean
}

export type PickerState = {
  jobId: string
  /** By the id of the job. One that is missing has not been touched. */
  jobs: Record<string, JobState>
  solved: string[]
}

export type Verdict =
  | { kind: 'right' }
  /** It breaks a need of the job, and may have a lower bar all the same. */
  | { kind: 'breaks'; reason: Reason; isLower: boolean }
  /** It would do, and another one that would do has a lower bar. */
  | { kind: 'higher' }

/** A job and what the reader did with it, sorted out for the view. */
export type Scene = {
  spec: ModelPickerSpec
  job: Job
  current: JobState
  /** What the reader asks for, with the numbers of the job. */
  asked: Needs
  /** From the highest quality to the lowest, and then in or out. */
  candidates: Candidate[]
  left: Candidate[]
  out: Candidate[]
  choice: Candidate | null
  /** Only once the choice is given as the answer. */
  verdict: Verdict | null
}

/** Sizes of a bar, in viewBox units. */
export type BarFrame = {
  width: number
  height: number
  /** The shortest one, so its outline can still be seen. */
  minWidth: number
}

export type Bar = { width: number; height: number }

export type RowView = {
  id: string
  name: string
  quality: number
  /** What the month costs or uses, in words. */
  month: string
  /** Its bar, as a share of the highest one. */
  share: number
  isOut: boolean
  /** Why it is out or, once it is the answer, what it is worth. */
  note: string | null
  /** Only for the candidate just given as the answer. */
  verdict: 'right' | 'wrong' | null
}

export type PickerView = {
  cases: { id: string; text: string; isDone: boolean }[]
  needs: { id: string; need: Switchable; label: string; isOn: boolean }[]
  quality: { value: number; display: string }
  /** What the bars show. */
  heading: string
  /** From the highest quality to the lowest. */
  rows: RowView[]
  /** How many rows are above the line of the minimum quality. */
  above: number
  choice: string | null
  /** Null when nothing in this job is cheaper with a cache. */
  cache: { help: string; isOn: boolean } | null
  canAnswer: boolean
  /** What comes after a solved job. */
  next: { label: string; jobId: string | null } | null
  goal: { reached: boolean; text: string }
  reading: string
}

import { AI_ML_QUESTIONS } from '@/lib/content/ai-practitioner/exam-ai-ml'
import { FM_APPLICATIONS_QUESTIONS } from '@/lib/content/ai-practitioner/exam-fm-applications'
import { GENAI_QUESTIONS } from '@/lib/content/ai-practitioner/exam-genai'
import { RESPONSIBLE_AI_QUESTIONS } from '@/lib/content/ai-practitioner/exam-responsible-ai'
import { SECURITY_GOVERNANCE_QUESTIONS } from '@/lib/content/ai-practitioner/exam-security-governance'
import type { Exam } from '@/lib/content/schema'

/** As many questions and minutes as the real exam, in our own questions. */
export const AI_PRACTITIONER_EXAM: Exam = {
  title: { es: 'Examen de práctica', en: 'Practice exam' },
  minutes: 90,
  questions: [
    ...AI_ML_QUESTIONS,
    ...GENAI_QUESTIONS,
    ...FM_APPLICATIONS_QUESTIONS,
    ...RESPONSIBLE_AI_QUESTIONS,
    ...SECURITY_GOVERNANCE_QUESTIONS,
  ],
}

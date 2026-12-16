import { z } from 'zod'

/** A missing or blank translation is an error, not a fallback. */
export const LocalizedTextSchema = z.strictObject({
  es: z.string().trim().min(1),
  en: z.string().trim().min(1),
})

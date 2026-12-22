import type { Locale } from '@/i18n/routing'

/**
 * A legal page (privacy policy, accessibility statement) in plain structured text.
 * Links are written as [text](href). Kept in code, not in the CMS: these texts change rarely
 * and should be reviewed (ideally by a lawyer) before each change.
 */
export type LegalSection = { heading: string; paragraphs?: string[]; list?: string[] }
export type LegalDoc = {
  title: string
  description: string
  intro: string[]
  sections: LegalSection[]
}
export type LegalTexts = Record<Locale, LegalDoc>

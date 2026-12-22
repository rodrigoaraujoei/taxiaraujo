import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

import { LegalPage } from '@/components/LegalPage'
import { privacy } from '@/content/legal/privacy'
import type { Locale } from '@/i18n/routing'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale }> }

/** Date of the last review. Change it whenever the text in src/content/legal/privacy.ts changes. */
const UPDATED = '2026-12-22'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const doc = privacy[locale]
  return pageMetadata(locale, '/privacidade', { title: doc.title, description: doc.description })
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  return <LegalPage doc={privacy[locale]} locale={locale} updated={UPDATED} />
}

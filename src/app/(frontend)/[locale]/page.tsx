import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata(locale, '/', {})
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale })

  return (
    <section className="on-light mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <h1 className="text-5xl font-extrabold tracking-[-0.03em] sm:text-6xl">Táxi Araújo</h1>
      <p className="mt-4 text-lg text-ink-soft">{t('footer.signature')}</p>
      <p className="mt-8 text-ink-soft">[TODO: Fase 3: hero, serviços e secção 100% elétrico]</p>
    </section>
  )
}

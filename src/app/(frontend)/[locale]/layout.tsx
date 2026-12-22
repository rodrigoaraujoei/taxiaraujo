import type { Metadata, Viewport } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { SiteFooter } from '@/components/SiteFooter'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'
import { SiteHeader } from '@/components/SiteHeader'
import { htmlLang, routing, type Locale } from '@/i18n/routing'
import { skipDbAtBuild } from '@/lib/build'
import { site } from '@/lib/site'

import { inter, outfit } from '../fonts'
import '../globals.css'

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> }

export function generateStaticParams() {
  if (skipDbAtBuild) return []
  return routing.locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: '#342E2C',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })

  return {
    metadataBase: new URL(site.url),
    title: { default: t('homeTitle'), template: `%s · ${t('siteName')}` },
    description: t('description'),
    applicationName: t('siteName'),
    icons: {
      icon: [
        { url: '/brand/favicon/favicon.svg', type: 'image/svg+xml' },
        { url: '/brand/favicon/favicon-32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: '/brand/favicon/apple-touch-icon.png',
    },
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      images: [{ url: '/brand/social/og-image.png', width: 1200, height: 630, alt: 'Táxi Araújo' }],
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'a11y' })

  return (
    <html lang={htmlLang[locale as Locale]} className={`${outfit.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-s bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t('skip')}
        </a>
        <NextIntlClientProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppFloat locale={locale as Locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

import type { Metadata } from 'next'

import { getPathname } from '@/i18n/navigation'
import { htmlLang, locales, type AppPathname, type Locale } from '@/i18n/routing'

import { site } from './site'

const ogLocale: Record<Locale, string> = {
  pt: 'pt_PT',
  en: 'en_GB',
  fr: 'fr_FR',
  it: 'it_IT',
  de: 'de_DE',
  es: 'es_ES',
}

const absolute = (locale: Locale, href: AppPathname) => site.url + getPathname({ locale, href })

/** canonical + hreflang for every site language + x-default (PT). */
export function alternatesFor(locale: Locale, href: AppPathname): Metadata['alternates'] {
  const languages: Record<string, string> = {}
  for (const l of locales) languages[htmlLang[l]] = absolute(l, href)
  languages['x-default'] = absolute('pt', href)
  return { canonical: absolute(locale, href), languages }
}

export function pageMetadata(
  locale: Locale,
  href: AppPathname,
  { title, description }: { title?: string; description?: string },
): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: alternatesFor(locale, href),
    openGraph: {
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      url: absolute(locale, href),
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
  }
}

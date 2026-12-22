import type { Metadata } from 'next'

import { getPathname } from '@/i18n/navigation'
import { htmlLang, locales, type Locale, type StaticPathname } from '@/i18n/routing'

import { site } from './site'

const ogLocale: Record<Locale, string> = {
  pt: 'pt_PT',
  en: 'en_GB',
  fr: 'fr_FR',
  it: 'it_IT',
  de: 'de_DE',
  es: 'es_ES',
}

type Href = Parameters<typeof getPathname>[0]['href']

/**
 * A page address: a fixed page ('/servicos'), or a function giving the href per language,
 * for pages whose parameter is translated too (a service's slug).
 */
export type PageHref = StaticPathname | ((locale: Locale) => Href)

const hrefFor = (href: PageHref, locale: Locale): Href =>
  typeof href === 'function' ? href(locale) : href

const absolute = (locale: Locale, href: PageHref) =>
  site.url + getPathname({ locale, href: hrefFor(href, locale) })

export const absoluteUrl = absolute

/** hreflang map (every site language + x-default = PT), for <head> and the sitemap. */
export function languagesFor(href: PageHref): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const l of locales) languages[htmlLang[l]] = absolute(l, href)
  languages['x-default'] = absolute('pt', href)
  return languages
}

/** canonical + hreflang for every site language + x-default (PT). */
export function alternatesFor(locale: Locale, href: PageHref): Metadata['alternates'] {
  return { canonical: absolute(locale, href), languages: languagesFor(href) }
}

export function pageMetadata(
  locale: Locale,
  href: PageHref,
  {
    title,
    description,
    image,
  }: { title?: string; description?: string; image?: { url: string; alt: string } },
): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: alternatesFor(locale, href),
    openGraph: {
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(image ? { images: [{ url: image.url, alt: image.alt }] } : {}),
      url: absolute(locale, href),
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
  }
}

import type { Locale } from '@/i18n/routing'
import { htmlLang } from '@/i18n/routing'

import { site } from './site'

/**
 * schema.org data for search engines. Owner's rules apply here too:
 * - no street address (only the city), no map pin;
 * - no ratings or review counts (none are invented, and Google ignores self-published ones).
 */
export const businessId = `${site.url}/#empresa`

const city = {
  '@type': 'City',
  name: 'Viana do Castelo',
}

export function businessJsonLd(locale: Locale, { description }: { description: string }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: site.name,
        legalName: site.legalName,
        taxID: site.nif,
        description,
        url: site.url,
        logo: `${site.url}/brand/favicon/icon-512.png`,
        image: `${site.url}/brand/social/og-image.png`,
        telephone: site.phoneE164,
        email: site.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Viana do Castelo',
          addressCountry: 'PT',
        },
        areaServed: city,
        hasMap: site.mapsUrl,
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        // Languages the owner answers in (DE and ES pages exist, but replies are PT/EN/FR/IT).
        knowsLanguage: ['pt-PT', 'en', 'fr', 'it'],
        sameAs: [site.facebook, site.instagram],
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#site`,
        name: site.name,
        url: site.url,
        inLanguage: htmlLang[locale],
        publisher: { '@id': businessId },
      },
    ],
  }
}

export function serviceJsonLd(
  locale: Locale,
  {
    name,
    description,
    url,
    parents,
  }: {
    name: string
    description?: string | null
    url: string
    /** Breadcrumb above this page, e.g. Início > Serviços. */
    parents: { name: string; url: string }[]
  },
) {
  const trail = [...parents, { name, url }]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TaxiService',
        name,
        ...(description ? { description } : {}),
        url,
        inLanguage: htmlLang[locale],
        provider: { '@id': businessId },
        areaServed: city,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((crumb, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      },
    ],
  }
}

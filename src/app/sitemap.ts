import type { MetadataRoute } from 'next'

import { locales, type StaticPathname } from '@/i18n/routing'
import { getServicos, getServicoSlugs } from '@/lib/cms'
import { absoluteUrl, languagesFor, type PageHref } from '@/lib/seo'

// Built on each request (cheap, and the database is not reachable while building on Railway),
// so new services appear without a deploy.
export const dynamic = 'force-dynamic'

const pages: StaticPathname[] = [
  '/',
  '/servicos',
  '/fotos',
  '/contactos',
  '/acessibilidade',
  '/privacidade',
]

/** One entry per page and language, each listing all its translations (hreflang). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = []
  const add = (href: PageHref, lastModified?: string) => {
    const languages = languagesFor(href)
    for (const locale of locales) {
      entries.push({
        url: absoluteUrl(locale, href),
        ...(lastModified ? { lastModified } : {}),
        alternates: { languages },
      })
    }
  }

  for (const page of pages) add(page)

  for (const servico of await getServicos('pt')) {
    const slugs = await getServicoSlugs(servico.id)
    add(
      (l) => ({ pathname: '/servicos/[slug]', params: { slug: slugs[l] || slugs.pt } }),
      servico.updatedAt,
    )
  }

  return entries
}

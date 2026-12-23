import 'server-only'

import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { locales, type Locale } from '@/i18n/routing'
import type { Definicoe, Foto, Frota, Servico, Tarifa, Testemunho } from '@/payload-types'

/**
 * Read-only access to the CMS for the public pages. Every call runs with access control on
 * (overrideAccess: false), exactly as an anonymous visitor: unpublished testimonials and the
 * contact requests can never leak into a page.
 */
const payload = cache(() => getPayload({ config }))

const asVisitor = { overrideAccess: false } as const

export const getServicos = cache(async (locale: Locale): Promise<Servico[]> => {
  const p = await payload()
  const { docs } = await p.find({
    collection: 'servicos',
    locale,
    sort: 'ordem',
    depth: 1,
    limit: 50,
    ...asVisitor,
  })
  return docs
})

export const getServicoBySlug = cache(
  async (locale: Locale, slug: string): Promise<Servico | null> => {
    const p = await payload()
    const { docs } = await p.find({
      collection: 'servicos',
      locale,
      where: { slug: { equals: slug } },
      depth: 1,
      limit: 1,
      ...asVisitor,
    })
    if (docs[0]) return docs[0]
    // A service not yet translated shows its Portuguese slug and text in every language
    // (localization fallback), but the query above only matches slugs stored in this locale.
    if (locale === 'pt') return null
    const { docs: pt } = await p.find({
      collection: 'servicos',
      locale: 'pt',
      where: { slug: { equals: slug } },
      depth: 0,
      limit: 1,
      ...asVisitor,
    })
    if (!pt[0]) return null
    const doc = await p.findByID({
      collection: 'servicos',
      id: pt[0].id,
      locale,
      depth: 1,
      ...asVisitor,
    })
    return doc.slug === slug ? doc : null
  },
)

/** A slug may come from another language (e.g. a link built before the page hydrated). */
export const findServicoInAnyLocale = cache(async (slug: string): Promise<Servico | null> => {
  for (const locale of locales) {
    const found = await getServicoBySlug(locale, slug)
    if (found) return found
  }
  return null
})

/** The service's slug in every language, for hreflang and the language switcher. */
export const getServicoSlugs = cache(async (id: number): Promise<Record<Locale, string>> => {
  const p = await payload()
  const entries = await Promise.all(
    locales.map(async (locale) => {
      const doc = await p.findByID({ collection: 'servicos', id, locale, depth: 0, ...asVisitor })
      return [locale, doc.slug ?? ''] as const
    }),
  )
  return Object.fromEntries(entries) as Record<Locale, string>
})

export const getDefinicoes = cache(async (locale: Locale): Promise<Definicoe> => {
  const p = await payload()
  return p.findGlobal({ slug: 'definicoes', locale, ...asVisitor })
})

export const getFrota = cache(async (locale: Locale): Promise<Frota> => {
  const p = await payload()
  return p.findGlobal({ slug: 'frota', locale, ...asVisitor })
})

/** Only testimonials with the "authorised to publish" box ticked (enforced by access control). */
export const getTestemunhos = cache(async (): Promise<Testemunho[]> => {
  const p = await payload()
  const { docs } = await p.find({
    collection: 'testemunhos',
    sort: '-data',
    limit: 12,
    ...asVisitor,
  })
  return docs
})

/** Every photo, for the Fotos page (newest first when dated, otherwise in the order added). */
export const getFotos = cache(async (locale: Locale): Promise<Foto[]> => {
  const p = await payload()
  const { docs } = await p.find({
    collection: 'fotos',
    locale,
    depth: 0,
    sort: ['-data', 'createdAt'],
    limit: 300,
    ...asVisitor,
  })
  return docs
})

/** Photos ticked "Mostrar na página inicial", for the home carousel. */
export const getFotosDestaque = cache(async (locale: Locale): Promise<Foto[]> => {
  const p = await payload()
  const { docs } = await p.find({
    collection: 'fotos',
    locale,
    depth: 0,
    where: { destaque: { equals: true } },
    sort: ['-data', 'createdAt'],
    limit: 24,
    ...asVisitor,
  })
  return docs
})

export const getFotosDoServico = cache(async (locale: Locale, id: number): Promise<Foto[]> => {
  const p = await payload()
  const { docs } = await p.find({
    collection: 'fotos',
    locale,
    where: { servico: { equals: id } },
    // Newest first when dated; otherwise in the order they were added (the owner's order).
    sort: ['-data', 'createdAt'],
    limit: 24,
    ...asVisitor,
  })
  return docs
})

export const getTarifasDoServico = cache(async (locale: Locale, id: number): Promise<Tarifa[]> => {
  const p = await payload()
  const { docs } = await p.find({
    collection: 'tarifas',
    locale,
    where: { servico: { equals: id } },
    sort: 'ordem',
    limit: 50,
    ...asVisitor,
  })
  return docs
})

/** Upload relation as a usable photo, or null when it is empty or not populated. */
export const asFoto = (value: number | Foto | null | undefined): Foto | null =>
  value && typeof value === 'object' && value.url ? value : null

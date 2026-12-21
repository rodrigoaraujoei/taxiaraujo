/**
 * Fills the database with the initial content. Safe to run more than once: services are
 * matched by their Portuguese slug, never duplicated, and a service already marked
 * "Texto confirmado pela empresa" (revisto) is never overwritten.
 *
 *   npm run seed
 *
 * It does not create users (the first account is made in /admin) and never adds photos or
 * prices. Testimonials are the real Facebook ones, hidden until authorised.
 */
import { getPayload } from 'payload'

import config from '../payload.config'
import { seedServicos } from './servicos'
import { servicosDeEs } from './servicos-de-es'
import { sobreNos } from './sobre-nos'
import { seedTestemunhos } from './testemunhos'

const locales = ['pt', 'en', 'fr', 'it', 'de', 'es'] as const
type Locale = (typeof locales)[number]

const richText = (paragraphs: string[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      textFormat: 0,
      textStyle: '',
      children: [
        { type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 },
      ],
    })),
  },
})

const payload = await getPayload({ config })

for (const s of seedServicos) {
  const localized = (locale: Locale) => {
    if (locale === 'de' || locale === 'es') {
      const x = servicosDeEs[s.key][locale]
      return { ...x, texto: richText(x.texto) }
    }
    return {
      titulo: s.titulo[locale],
      slug: s.slug[locale],
      resumo: s.resumo[locale],
      texto: richText(s.texto[locale]),
      mensagemWhatsapp: s.mensagemWhatsapp[locale],
    }
  }

  const existing = await payload.find({
    collection: 'servicos',
    where: { slug: { equals: s.slug.pt } },
    locale: 'pt',
    limit: 1,
  })

  if (existing.docs[0]?.revisto) {
    payload.logger.info(`Serviço já confirmado, não mexo: ${s.titulo.pt}`)
    continue
  }

  // revisto: false until the owner's father has checked the example texts in the admin.
  const shared = { icone: s.icone, ordem: s.ordem, destaque: s.destaque, revisto: false }
  const id =
    existing.docs[0]?.id ??
    (
      await payload.create({
        collection: 'servicos',
        locale: 'pt',
        data: { ...shared, ...localized('pt') },
      })
    ).id

  for (const locale of locales) {
    await payload.update({
      collection: 'servicos',
      id,
      locale,
      data: locale === 'pt' ? { ...shared, ...localized(locale) } : localized(locale),
    })
  }
  payload.logger.info(`Serviço: ${s.titulo.pt}`)
}

await payload.updateGlobal({
  slug: 'definicoes',
  locale: 'pt',
  data: {
    telefone: '926 045 402',
    telefoneInternacional: '+351926045402',
    whatsapp: '351926045402',
    email: 'booking@taxiaraujo.com',
    morada: 'Viana do Castelo, Portugal',
    horario: 'Todos os dias, 24 horas',
    linguasFaladas: ['pt', 'en', 'fr', 'it'],
    // Facebook page, checked by the owner on 2026-12-21: "100% recomendam (10 críticas)".
    facebookAvaliacao: { percentagem: 100, total: 10, verificadoEm: '2026-12-21' },
    redes: {
      facebook: 'https://www.facebook.com/vianataxiaraujo',
      instagram: 'https://www.instagram.com/viana_taxi_araujo/',
    },
  },
})
// Owner (2026-12-21): open 24 hours.
for (const [locale, morada, horario] of [
  ['en', 'Viana do Castelo, Portugal', 'Every day, 24 hours'],
  ['fr', 'Viana do Castelo, Portugal', 'Tous les jours, 24\u00a0h/24'],
  ['it', 'Viana do Castelo, Portogallo', 'Tutti i giorni, 24 ore su 24'],
  ['de', 'Viana do Castelo, Portugal', 'Täglich, rund um die Uhr'],
  ['es', 'Viana do Castelo, Portugal', 'Todos los días, 24 horas'],
] as const) {
  await payload.updateGlobal({ slug: 'definicoes', locale, data: { morada, horario } })
}
// "A nossa história": the owner's text (see sobre-nos.ts). The photo chosen in the admin is kept.
const fotoSobreNos = (await payload.findGlobal({ slug: 'definicoes', depth: 0 })).sobreNos?.foto
for (const [locale, titulo, paragrafos] of sobreNos) {
  await payload.updateGlobal({
    slug: 'definicoes',
    locale,
    data: { sobreNos: { titulo, texto: paragrafos.join('\n\n'), foto: fotoSobreNos } },
  })
}
payload.logger.info('Definições de contacto')

// Owner's figures (2026-12-21): two electric cars, a Kia EV3 and a Kia e-Niro, 5 seats each.
await payload.updateGlobal({
  slug: 'frota',
  data: {
    veiculosEletricos: 2,
    veiculos: [
      { modelo: 'Kia EV3', lugares: 5 },
      { modelo: 'Kia e-Niro', lugares: 5 },
    ],
  },
})
payload.logger.info('Frota')

// Real Facebook recommendations. Created once and never overwritten, so a box ticked in the
// admin ("autorizado") is kept. They stay hidden on the site until that box is ticked.
for (const t of seedTestemunhos) {
  const found = await payload.find({
    collection: 'testemunhos',
    where: { and: [{ nome: { equals: t.nome } }, { origem: { equals: 'Facebook' } }] },
    limit: 1,
  })
  if (found.totalDocs === 0) {
    await payload.create({
      collection: 'testemunhos',
      data: { ...t, origem: 'Facebook', autorizado: false },
    })
  }
}
payload.logger.info(`Testemunhos do Facebook: ${seedTestemunhos.length} (por autorizar)`)

payload.logger.info('Dados iniciais carregados.')
process.exit(0)

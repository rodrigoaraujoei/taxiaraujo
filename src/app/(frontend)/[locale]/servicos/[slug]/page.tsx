import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'

import { ContactBand } from '@/components/home/ContactBand'
import { Icon } from '@/components/Icon'
import { SetAlternateSlugs } from '@/components/LanguageAlternates'
import { CmsPhoto, PhotoSlot } from '@/components/Photo'
import { PhotoGallery } from '@/components/photos/PhotoGallery'
import { JsonLd } from '@/components/JsonLd'
import { ServiceIcon } from '@/components/ServiceIcon'
import { ServiceList } from '@/components/ServiceList'
import { btn, container } from '@/components/ui'
import { Link, redirect } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import {
  asFoto,
  findServicoInAnyLocale,
  getDefinicoes,
  getFotosDoServico,
  getServicoBySlug,
  getServicos,
  getServicoSlugs,
  getTarifasDoServico,
} from '@/lib/cms'
import { toPhotoItems } from '@/lib/photos'
import { serviceJsonLd } from '@/lib/jsonld'
import { skipDbAtBuild } from '@/lib/build'
import { withoutEmptyParagraphs } from '@/lib/richtext'
import { absoluteUrl, pageMetadata } from '@/lib/seo'
import { telHref, whatsappWithText } from '@/lib/site'

type Props = { params: Promise<{ locale: Locale; slug: string }> }

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (skipDbAtBuild) return []
  const locale = hasLocale(routing.locales, params?.locale) ? params.locale : routing.defaultLocale
  const servicos = await getServicos(locale)
  return servicos.filter((s) => s.slug).map((s) => ({ slug: s.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const servico = await getServicoBySlug(locale, decodeURIComponent(slug))
  if (!servico) return {}
  const slugs = await getServicoSlugs(servico.id)
  const foto = asFoto(servico.fotoPrincipal)
  return pageMetadata(
    locale,
    (l) => ({ pathname: '/servicos/[slug]', params: { slug: slugs[l] || slugs.pt } }),
    {
      title: servico.titulo,
      description: servico.resumo,
      image: foto?.url ? { url: foto.url, alt: foto.alt ?? '' } : undefined,
    },
  )
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug: rawSlug } = await params
  setRequestLocale(locale)
  const slug = decodeURIComponent(rawSlug)

  const servico = await getServicoBySlug(locale, slug)
  if (!servico) {
    // The slug may be from another language (e.g. /en/services/caminho-de-santiago):
    // send the visitor to this service's address in the current language.
    const other = await findServicoInAnyLocale(slug)
    if (!other) notFound()
    const slugs = await getServicoSlugs(other.id)
    if (!slugs[locale] || slugs[locale] === slug) notFound()
    return redirect({
      href: { pathname: '/servicos/[slug]', params: { slug: slugs[locale] } },
      locale,
    })
  }

  const t = await getTranslations({ locale })
  const format = await getFormatter({ locale })
  const [slugs, fotos, tarifas, servicos, definicoes] = await Promise.all([
    getServicoSlugs(servico.id),
    getFotosDoServico(locale, servico.id),
    getTarifasDoServico(locale, servico.id),
    getServicos(locale),
    getDefinicoes(locale),
  ])

  const principal = asFoto(servico.fotoPrincipal)
  const gallery = fotos.filter((f) => f.id !== principal?.id)
  const others = servicos.filter((s) => s.id !== servico.id)
  const price = (value: number) =>
    format.number(value, {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
    })

  return (
    <>
      <SetAlternateSlugs slugs={slugs} />
      <JsonLd
        data={serviceJsonLd(locale, {
          name: servico.titulo,
          description: servico.resumo,
          url: absoluteUrl(locale, () => ({
            pathname: '/servicos/[slug]',
            params: { slug: slugs[locale] || slug },
          })),
          parents: [
            { name: t('nav.home'), url: absoluteUrl(locale, '/') },
            { name: t('nav.services'), url: absoluteUrl(locale, '/servicos') },
          ],
        })}
      />

      <article className="on-light">
        <div className={`${container} pt-8 pb-16 sm:pb-24`}>
          <nav aria-label={t('service.breadcrumb')}>
            <ol className="flex flex-wrap items-center gap-x-2 text-sm text-ink-soft">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {t('nav.home')}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/servicos"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {t('nav.services')}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-ink">
                {servico.titulo}
              </li>
            </ol>
          </nav>

          <header className="mt-6 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="grid size-14 place-items-center rounded-full bg-mist text-brand-deep">
                <ServiceIcon icone={servico.icone} className="size-7" />
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-balance sm:text-5xl">
                {servico.titulo}
              </h1>
              <p className="mt-5 text-xl text-ink-soft">{servico.resumo}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappWithText(servico.mensagemWhatsapp)} className={btn.ink}>
                  <Icon name="message" />
                  {t('service.askWhatsapp')}
                </a>
                <a href={telHref} className={btn.primary}>
                  <Icon name="phone" />
                  {t('cta.call')} {t('phone.display')}
                </a>
              </div>
            </div>
            {principal ? (
              <CmsPhoto
                foto={principal}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[4/3] w-full rounded-(--radius-l) object-cover shadow-elevated"
              />
            ) : (
              <PhotoSlot label={t('service.photoPlaceholder')} className="aspect-[4/3] w-full" />
            )}
          </header>

          {servico.texto ? (
            <div className="mt-14 max-w-[68ch] text-lg [&_a]:text-brand-deep [&_a]:underline [&_h2]:mt-10 [&_h2]:text-3xl [&_h2]:font-bold [&_h3]:mt-8 [&_h3]:text-2xl [&_h3]:font-bold [&_li]:mt-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-5 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
              <RichText data={withoutEmptyParagraphs(servico.texto)} />
            </div>
          ) : null}

          {gallery.length ? (
            <section aria-labelledby="gallery-title" className="mt-16">
              <h2 id="gallery-title" className="text-3xl font-bold">
                {t('service.gallery')}
              </h2>
              <div className="mt-6">
                <PhotoGallery photos={toPhotoItems(gallery)} />
              </div>
            </section>
          ) : null}

          {tarifas.length ? (
            <section aria-labelledby="prices-title" className="mt-16 max-w-3xl">
              <h2 id="prices-title" className="text-3xl font-bold">
                {t('service.prices')}
              </h2>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">
                    {t('service.prices')}: {servico.titulo}
                  </caption>
                  <thead>
                    <tr className="border-b-2 border-ink">
                      <th scope="col" className="py-3 pr-4">
                        {t('service.priceFrom')}
                      </th>
                      <th scope="col" className="py-3 pr-4">
                        {t('service.priceTo')}
                      </th>
                      <th scope="col" className="py-3 text-right">
                        {t('service.price')}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tarifas.map((r) => (
                      <tr key={r.id} className="border-b border-line align-top">
                        <td className="py-3 pr-4">{r.origem}</td>
                        <th scope="row" className="py-3 pr-4 font-normal">
                          {r.destino}
                          {r.notas ? (
                            <span className="mt-1 block text-sm text-ink-soft">{r.notas}</span>
                          ) : null}
                        </th>
                        <td className="py-3 text-right font-semibold whitespace-nowrap">
                          {t('service.fromPrice', { price: price(r.precoAPartirDe) })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-ink-soft">{t('service.pricesNote')}</p>
            </section>
          ) : null}
        </div>
      </article>

      {others.length ? (
        <section aria-labelledby="others-title" className="on-light border-t border-line">
          <div className={`${container} py-16 sm:py-20`}>
            <h2 id="others-title" className="mb-8 text-3xl font-bold sm:text-4xl">
              {t('service.others')}
            </h2>
            <ServiceList servicos={others} />
          </div>
        </section>
      ) : null}

      <ContactBand
        locale={locale}
        horario={definicoes.horario}
        whatsappText={servico.mensagemWhatsapp}
      />
    </>
  )
}

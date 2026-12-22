import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { About } from '@/components/home/About'
import { ContactBand } from '@/components/home/ContactBand'
import { ElectricSection, hasFleetData } from '@/components/home/ElectricSection'
import { Hero } from '@/components/home/Hero'
import { HomePhotos } from '@/components/home/HomePhotos'
import { Reviews } from '@/components/home/Reviews'
import { SantiagoRoute } from '@/components/home/SantiagoRoute'
import { JsonLd } from '@/components/JsonLd'
import { ServiceList } from '@/components/ServiceList'
import { container } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getDefinicoes, getFotosDestaque, getFrota, getServicos, getTestemunhos } from '@/lib/cms'
import { toPhotoItems } from '@/lib/photos'
import { businessJsonLd } from '@/lib/jsonld'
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

  const [servicos, definicoes, frota, testemunhos, destaques] = await Promise.all([
    getServicos(locale),
    getDefinicoes(locale),
    getFrota(locale),
    getTestemunhos(),
    getFotosDestaque(locale),
  ])

  // The highlighted service (Caminho de Santiago) gets its own section; the rest follow.
  const featured = servicos.find((s) => s.destaque) ?? servicos[0]
  const others = servicos.filter((s) => s.id !== featured?.id)

  return (
    <>
      <JsonLd data={businessJsonLd(locale, { description: t('meta.description') })} />
      <Hero locale={locale} />

      <About locale={locale} sobreNos={definicoes.sobreNos} />

      {featured ? <SantiagoRoute locale={locale} servico={featured} /> : null}

      {others.length ? (
        <section aria-labelledby="services-title" className="on-light">
          <div className={`${container} py-16 sm:py-24`}>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2
                id="services-title"
                className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"
              >
                {t('home.servicesHeading')}
              </h2>
              <Link
                href="/servicos"
                className="inline-flex min-h-11 items-center font-semibold text-brand-deep underline decoration-2 underline-offset-4 hover:text-ink"
              >
                {t('home.servicesAll')}
              </Link>
            </div>
            <ServiceList servicos={others} />
          </div>
        </section>
      ) : null}

      <HomePhotos locale={locale} photos={toPhotoItems(destaques)} />

      {hasFleetData(frota) ? <ElectricSection locale={locale} frota={frota} /> : null}

      <Reviews
        locale={locale}
        testemunhos={testemunhos}
        facebook={definicoes.facebookAvaliacao}
        facebookUrl={definicoes.redes?.facebook}
      />

      <ContactBand locale={locale} horario={definicoes.horario} />
    </>
  )
}

import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ContactBand } from '@/components/home/ContactBand'
import { ServiceList } from '@/components/ServiceList'
import { container } from '@/components/ui'
import type { Locale } from '@/i18n/routing'
import { getDefinicoes, getServicos } from '@/lib/cms'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return pageMetadata(locale, '/servicos', {
    title: t('pages.services'),
    description: t('service.intro'),
  })
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale })
  const [servicos, definicoes] = await Promise.all([getServicos(locale), getDefinicoes(locale)])

  // Highlighted services (Caminho de Santiago) first, then the CMS order.
  const ordered = [...servicos.filter((s) => s.destaque), ...servicos.filter((s) => !s.destaque)]

  return (
    <>
      <section className="on-light">
        <div className={`${container} py-14 sm:py-20`}>
          <h1 className="text-5xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            {t('pages.services')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">{t('service.intro')}</p>
          <div className="mt-12">
            <ServiceList servicos={ordered} headingLevel="h2" />
          </div>
        </div>
      </section>
      <ContactBand locale={locale} horario={definicoes.horario} />
    </>
  )
}

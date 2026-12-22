import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ContactBand } from '@/components/home/ContactBand'
import { PhotoGallery, type PhotoFilter } from '@/components/photos/PhotoGallery'
import { container } from '@/components/ui'
import type { Locale } from '@/i18n/routing'
import { getDefinicoes, getFotos, getServicos } from '@/lib/cms'
import { toPhotoItems } from '@/lib/photos'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return pageMetadata(locale, '/fotos', {
    title: t('pages.photos'),
    description: t('photos.intro'),
  })
}

export default async function PhotosPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale })

  const [fotos, servicos, definicoes] = await Promise.all([
    getFotos(locale),
    getServicos(locale),
    getDefinicoes(locale),
  ])
  const photos = toPhotoItems(fotos)

  // One filter per service that has photos, in the services' order, then the fleet photos.
  const filters: PhotoFilter[] = servicos
    .filter((s) => photos.some((p) => p.servico === s.id))
    .map((s) => ({ value: s.id, label: s.titulo }))
  if (photos.some((p) => p.servico === null)) {
    filters.push({ value: 'frota', label: t('photos.fleet') })
  }

  return (
    <>
      <section aria-labelledby="page-title" className="on-light">
        <div className={`${container} pt-12 pb-16 sm:pt-16 sm:pb-24`}>
          <h1 id="page-title" className="text-5xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            {t('pages.photos')}
          </h1>
          <p className="mt-4 mb-10 max-w-2xl text-lg text-ink-soft">{t('photos.intro')}</p>
          <PhotoGallery photos={photos} filters={filters.length > 1 ? filters : []} eager={4} />
        </div>
      </section>
      <ContactBand locale={locale} horario={definicoes.horario} />
    </>
  )
}

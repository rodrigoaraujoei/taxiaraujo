import { getTranslations } from 'next-intl/server'

import { PhotoCarousel } from '@/components/photos/PhotoCarousel'
import { container } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { PhotoItem } from '@/lib/photos'

/** Photos ticked "Mostrar na página inicial" in the admin. Hidden when there are none. */
export async function HomePhotos({ locale, photos }: { locale: Locale; photos: PhotoItem[] }) {
  if (photos.length === 0) return null
  const t = await getTranslations({ locale, namespace: 'home' })

  return (
    <section aria-labelledby="photos-title" className="on-light overflow-hidden">
      <div className={`${container} py-16 sm:py-24`}>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <h2 id="photos-title" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {t('photosHeading')}
          </h2>
          <Link
            href="/fotos"
            className="inline-flex min-h-11 items-center font-semibold text-brand-deep underline decoration-2 underline-offset-4 hover:text-ink"
          >
            {t('photosAll')}
          </Link>
        </div>
        <PhotoCarousel photos={photos} />
      </div>
    </section>
  )
}

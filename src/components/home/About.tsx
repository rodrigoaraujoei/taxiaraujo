import { getTranslations } from 'next-intl/server'

import { CmsPhoto, PhotoSlot } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import { container } from '@/components/ui'
import type { Locale } from '@/i18n/routing'
import { asFoto } from '@/lib/cms'
import type { Definicoe } from '@/payload-types'

/** "Sobre nós" from the CMS (Contactos e definições). Hidden when the text is empty. */
export async function About({
  locale,
  sobreNos,
}: {
  locale: Locale
  sobreNos: Definicoe['sobreNos']
}) {
  const paragraphs = (sobreNos?.texto ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
  if (!sobreNos?.titulo || paragraphs.length === 0) return null

  const t = await getTranslations({ locale, namespace: 'service' })
  const [lead, ...rest] = paragraphs
  const foto = asFoto(sobreNos.foto)

  return (
    <section aria-labelledby="about-title" className="on-light">
      <div
        className={`${container} grid items-start gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-20`}
      >
        <div className="max-w-2xl">
          <h2 id="about-title" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {sobreNos.titulo}
          </h2>
          <p className="mt-6 font-display text-2xl leading-snug font-semibold text-balance">
            {lead}
          </p>
          {rest.map((p) => (
            <p key={p} className="mt-5 text-lg text-ink-soft">
              {p}
            </p>
          ))}
        </div>
        <Reveal className="lg:sticky lg:top-28">
          {foto ? (
            <CmsPhoto
              foto={foto}
              sizes="(min-width: 1024px) 440px, 100vw"
              className="aspect-[4/3] w-full rounded-l object-cover shadow-floating lg:aspect-[4/5]"
            />
          ) : (
            <PhotoSlot
              label={t('photoPlaceholder')}
              className="aspect-[4/3] w-full lg:aspect-[4/5]"
            />
          )}
        </Reveal>
      </div>
    </section>
  )
}

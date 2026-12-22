import { getTranslations } from 'next-intl/server'

import { CmsPhoto, PhotoSlot } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import { container } from '@/components/ui'
import type { Locale } from '@/i18n/routing'
import { asFoto } from '@/lib/cms'
import type { Definicoe } from '@/payload-types'

/** Text between double asterisks ("**compromisso 100% elétrico**") is shown in bold. */
function withBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  )
}

/**
 * "Sobre nós" from the CMS (Contactos e definições). Hidden when the text is empty.
 * Title, first paragraph and photo on the left, the rest of the story on the right, so both
 * columns have a similar height and each line stays short enough to read comfortably.
 */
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
        className={`${container} grid items-start gap-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-20`}
      >
        <div>
          <h2 id="about-title" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {sobreNos.titulo}
          </h2>
          <p className="mt-6 max-w-xl font-display text-2xl leading-snug font-semibold text-balance">
            {withBold(lead)}
          </p>
          <Reveal className="mt-10">
            {foto ? (
              <CmsPhoto
                foto={foto}
                sizes="(min-width: 1024px) 440px, 100vw"
                className="aspect-[4/3] w-full rounded-(--radius-l) object-cover shadow-floating lg:aspect-[4/5]"
              />
            ) : (
              <PhotoSlot
                label={t('photoPlaceholder')}
                className="aspect-[4/3] w-full lg:aspect-[4/5]"
              />
            )}
          </Reveal>
        </div>
        <div className="max-w-[68ch]">
          {rest.map((p, i) => (
            <p key={p} className={`text-lg text-ink-soft ${i ? 'mt-5' : ''}`}>
              {withBold(p)}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

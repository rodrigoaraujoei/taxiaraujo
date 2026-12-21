import { getFormatter, getTranslations } from 'next-intl/server'

import { Icon } from '@/components/Icon'
import { Reveal } from '@/components/Reveal'
import { container } from '@/components/ui'
import type { Locale } from '@/i18n/routing'
import type { Definicoe, Testemunho } from '@/payload-types'

const langAttr = (lingua: Testemunho['lingua']) =>
  lingua === 'outra' ? undefined : lingua === 'pt' ? 'pt-PT' : lingua

/**
 * Real recommendations only: the Facebook figure (with the date it was checked) and the
 * testimonials whose authors agreed to publication. Hidden when there is neither.
 */
export async function Reviews({
  locale,
  testemunhos,
  facebook,
  facebookUrl,
}: {
  locale: Locale
  testemunhos: Testemunho[]
  facebook: Definicoe['facebookAvaliacao']
  facebookUrl?: string | null
}) {
  const hasRating = Boolean(facebook?.percentagem != null && facebook?.total)
  if (!hasRating && testemunhos.length === 0) return null

  const t = await getTranslations({ locale, namespace: 'home' })
  const format = await getFormatter({ locale })

  return (
    <section aria-labelledby="reviews-title" className="on-light">
      <div className={`${container} py-16 sm:py-24`}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="reviews-title" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {t('reviewsHeading')}
          </h2>

          {hasRating && facebook ? (
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mist text-brand-deep">
                <Icon name="thumbsUp" className="size-6" />
              </span>
              <div>
                <p className="font-display text-2xl font-bold">
                  {t('reviewsRecommend', { pct: facebook.percentagem ?? 0 })}
                </p>
                <p className="text-ink-soft">
                  {t('reviewsCount', { count: facebook.total ?? 0 })}
                  {facebook.verificadoEm ? (
                    <>
                      {' · '}
                      {t('reviewsChecked', {
                        date: format.dateTime(new Date(facebook.verificadoEm), {
                          dateStyle: 'medium',
                        }),
                      })}
                    </>
                  ) : null}
                </p>
                {facebookUrl ? (
                  <a
                    href={facebookUrl}
                    className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-deep underline decoration-2 underline-offset-4 hover:text-ink"
                  >
                    <Icon name="facebook" className="size-4" />
                    {t('reviewsLink')}
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>

        {testemunhos.length ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testemunhos.map((r, i) => (
              <li key={r.id}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <figure className="flex h-full flex-col rounded-m bg-mist p-6">
                    <blockquote lang={langAttr(r.lingua)} className="flex-1 text-lg">
                      <p>“{r.texto}”</p>
                    </blockquote>
                    <figcaption className="mt-4 text-sm text-ink-soft">
                      <span className="font-semibold text-ink">{r.nomePublico || r.nome}</span>
                      {r.origem ? ` · ${r.origem}` : ''}
                      {' · '}
                      {format.dateTime(new Date(r.data), { month: 'long', year: 'numeric' })}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}

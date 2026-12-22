import { getFormatter, getTranslations } from 'next-intl/server'

import { Icon } from '@/components/Icon'
import { container } from '@/components/ui'
import type { Locale } from '@/i18n/routing'
import type { Frota } from '@/payload-types'

/** True when the Frota global has anything to show; otherwise the section is hidden. */
export const hasFleetData = (frota: Frota) =>
  Boolean(frota.veiculosEletricos) ||
  Boolean(frota.veiculos?.length) ||
  Boolean(frota.numeros?.length)

/**
 * "100% elétrico" with the real fleet figures from the CMS. Only "100% elétrico" and numbers
 * with a source (EU Directive 2024/825): no generic environmental wording.
 */
export async function ElectricSection({ locale, frota }: { locale: Locale; frota: Frota }) {
  const t = await getTranslations({ locale, namespace: 'home' })
  const format = await getFormatter({ locale })

  return (
    <section aria-labelledby="electric-title" className="bg-ink text-white">
      <div className={`${container} grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <Icon name="zap" className="size-10 text-brand" />
          <h2
            id="electric-title"
            className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-balance text-white sm:text-5xl lg:text-6xl"
          >
            {t('electricHeading')}
          </h2>
          <p className="mt-6 max-w-md text-lg text-on-dark-soft">{t('electricText')}</p>
        </div>

        <div className="self-end">
          {frota.veiculosEletricos ? (
            <p className="font-display text-2xl font-bold">
              {t('electricVehicles', { count: frota.veiculosEletricos })}
            </p>
          ) : null}

          {frota.veiculos?.length ? (
            <ul className="mt-6 divide-y divide-white/20 border-y border-white/20">
              {frota.veiculos.map((v) => (
                <li key={v.id ?? v.modelo} className="flex items-center justify-between gap-4 py-4">
                  <span className="flex items-center gap-3 font-display text-lg font-semibold">
                    <Icon name="car" className="size-6 text-brand" />
                    {v.modelo}
                  </span>
                  {v.lugares ? (
                    <span className="flex items-center gap-2 text-on-dark-soft">
                      <Icon name="users" className="size-5" />
                      {t('electricSeats', { count: v.lugares })}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : null}

          {frota.numeros?.length ? (
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {frota.numeros.map((n) => (
                <div key={n.id ?? n.rotulo}>
                  <dt className="text-on-dark-soft">{n.rotulo}</dt>
                  <dd className="font-display text-3xl font-extrabold">{n.valor}</dd>
                  <dd className="mt-1 text-sm text-on-dark-soft">
                    {t('electricSource', {
                      source: n.fonte,
                      date: format.dateTime(new Date(n.dataFonte), { dateStyle: 'medium' }),
                    })}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  )
}

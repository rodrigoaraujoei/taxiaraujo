import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

import { Icon } from '@/components/Icon'
import { Reveal } from '@/components/Reveal'
import { btn, container } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { whatsappWithText } from '@/lib/site'
import type { Servico } from '@/payload-types'

/**
 * Main towns of the Caminho Português da Costa, listed north to south like a map
 * (Santiago at the top, Porto at the bottom). Geography only: which stages the company
 * serves is in the service text (CMS).
 */
const stops = [
  'Porto',
  'Vila do Conde',
  'Esposende',
  'Viana do Castelo',
  'Caminha',
  'A Guarda',
  'Baiona',
  'Vigo',
  'Redondela',
  'Pontevedra',
  'Caldas de Reis',
  'Padrón',
  'Santiago de Compostela',
].reverse()
const HERE = 'Viana do Castelo'
const localName = (stop: string, locale: Locale) =>
  stop === 'Porto' && locale === 'es' ? 'Oporto' : stop

export async function SantiagoRoute({ locale, servico }: { locale: Locale; servico: Servico }) {
  const t = await getTranslations({ locale })
  const last = stops.length - 1

  return (
    <section aria-labelledby="santiago-title" className="on-light bg-mist">
      <div
        className={`${container} grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-20`}
      >
        <div className="max-w-xl self-center">
          <h2
            id="santiago-title"
            className="text-4xl font-extrabold tracking-[-0.03em] text-balance sm:text-5xl"
          >
            {t('home.santiagoHeading')}
          </h2>
          <p className="mt-6 text-lg text-ink-soft">{servico.resumo}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappWithText(servico.mensagemWhatsapp)} className={btn.ink}>
              <Icon name="message" />
              {t('service.askWhatsapp')}
            </a>
            <Link
              href={{ pathname: '/servicos/[slug]', params: { slug: servico.slug ?? '' } }}
              className={btn.onLight}
            >
              {t('home.santiagoMore')}
            </Link>
          </div>
        </div>

        <Reveal>
          <p
            aria-hidden="true"
            className="mb-2 ml-0.5 flex items-center gap-1 font-display text-sm font-bold text-ink-soft"
          >
            <span className="text-brand-deep">▲</span> N
          </p>
          <ol
            aria-label={t('home.routeLabel')}
            className="relative ml-2 border-l-4 border-brand py-1 pl-8"
          >
            {stops.map((stop, i) => {
              const here = stop === HERE
              const end = i === 0 || i === last
              return (
                <li key={stop} className={`relative ${here ? 'my-5' : 'py-1.5'}`}>
                  {here ? (
                    <>
                      <Image
                        src="/brand/logos/svg/simbolo-fundo-claro.svg"
                        alt=""
                        width={40}
                        height={40}
                        unoptimized
                        className="absolute top-1/2 -left-[3.25rem] size-10 -translate-y-1/2 rounded-full bg-white shadow-elevated"
                      />
                      <span className="block font-display text-2xl font-extrabold">
                        {localName(stop, locale)}
                      </span>
                      <span className="mt-1 inline-block rounded-full bg-ink px-3 py-0.5 text-sm font-semibold text-white">
                        {t('home.routeHere')}
                      </span>
                    </>
                  ) : (
                    <>
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 -translate-y-1/2 rounded-full border-4 border-brand bg-white ${
                          end ? '-left-[2.6rem] size-5' : '-left-[2.4rem] size-3.5'
                        }`}
                      />
                      <span
                        className={
                          end ? 'font-display text-lg font-bold' : 'text-base text-ink-soft'
                        }
                      >
                        {localName(stop, locale)}
                      </span>
                    </>
                  )}
                </li>
              )
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}

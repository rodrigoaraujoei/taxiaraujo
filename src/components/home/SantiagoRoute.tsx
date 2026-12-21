import { getTranslations } from 'next-intl/server'

import { Icon } from '@/components/Icon'
import { SantiagoMap } from '@/components/home/SantiagoMap'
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
/**
 * Place names stay in their official form (Galician in Galicia, Portuguese in Portugal),
 * except where a language has its own well-established name for the place.
 */
const EXONYMS: Partial<Record<Locale, Record<string, string>>> = {
  fr: { 'Santiago de Compostela': 'Saint-Jacques-de-Compostelle' },
  it: { 'Santiago de Compostela': 'Santiago di Compostela' },
  es: { Porto: 'Oporto' },
}
const localName = (stop: string, locale: Locale) => EXONYMS[locale]?.[stop] ?? stop

export async function SantiagoRoute({ locale, servico }: { locale: Locale; servico: Servico }) {
  const t = await getTranslations({ locale })

  return (
    <section aria-labelledby="santiago-title" className="on-light bg-mist">
      <div
        className={`${container} grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-20`}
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

        <SantiagoMap
          routeLabel={t('home.routeLabel')}
          hereLabel={t('home.routeHere')}
          stops={stops.map((stop, i) => ({
            key: stop,
            name: localName(stop, locale),
            here: stop === HERE,
            end: i === 0 || i === stops.length - 1,
          }))}
        />
      </div>
    </section>
  )
}
